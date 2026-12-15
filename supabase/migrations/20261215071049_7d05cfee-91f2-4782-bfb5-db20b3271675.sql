-- 1. Bookings and guests are created only by the server-side checkout and by admins.
DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;
DROP POLICY IF EXISTS "Anyone can create guests" ON public.guests;

-- 2. Stop matching bookings and invoices on an unproven email address.
DROP POLICY IF EXISTS "Authenticated users can view own bookings" ON public.bookings;
CREATE POLICY "Authenticated users can view own bookings" ON public.bookings
  FOR SELECT TO authenticated USING (guest_id = auth.uid());
DROP POLICY IF EXISTS "Guests can view own invoices" ON public.invoices;
CREATE POLICY "Guests can view own invoices" ON public.invoices
  FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM public.bookings b WHERE b.id = invoices.booking_id AND b.guest_id = auth.uid()));

-- 3. Contact form: accept only well-formed, unread messages.
DROP POLICY IF EXISTS "Anyone can insert contact messages" ON public.contact_messages;
CREATE POLICY "Anyone can insert contact messages" ON public.contact_messages
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    is_read = false
    AND char_length(btrim(name)) BETWEEN 1 AND 200
    AND char_length(email) <= 320 AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND char_length(btrim(message)) BETWEEN 1 AND 10000
    AND char_length(coalesce(phone,'')) <= 40
    AND char_length(coalesce(subject,'')) <= 300
  );

-- 4. Role and credit lookups are not callable by visitors.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE roles && array['public','anon']::name[] AND concat(qual,' ',with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') THEN
    RAISE EXCEPTION 'a policy that calls has_role still applies to anon';
  END IF;
END $$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
REVOKE EXECUTE ON FUNCTION public.get_guest_available_credit(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_guest_available_credit(uuid) TO service_role;

-- 5. Legacy price lookup no longer reveals unpublished room types to visitors.
CREATE OR REPLACE FUNCTION public.get_base_price_for_date(p_room_type_id uuid, p_date date)
 RETURNS TABLE(price numeric, season_id uuid, day_type_id uuid)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_season_id UUID;
  v_day_type_id UUID;
  v_price NUMERIC;
  v_month INTEGER;
  v_day INTEGER;
BEGIN
  -- Visitors may only price published room types; admins and server-side callers keep full access.
  IF coalesce(auth.role(),'') IN ('anon','authenticated')
     AND NOT EXISTS (SELECT 1 FROM public.room_types r WHERE r.id=p_room_type_id AND r.is_published)
     AND NOT public.is_admin_new() THEN RETURN; END IF;

  IF NOT EXISTS (SELECT 1 FROM public.room_types r WHERE r.id=p_room_type_id AND r.pricing_status<>'configuration_required' AND EXISTS(SELECT 1 FROM public.room_units u WHERE u.room_type_id=r.id)) THEN RETURN; END IF;
 IF EXISTS(SELECT 1 FROM public.room_types WHERE id=p_room_type_id AND pricing_status='ready') THEN RETURN; END IF;

  v_month := EXTRACT(MONTH FROM p_date)::INTEGER;
  v_day := EXTRACT(DAY FROM p_date)::INTEGER;

  -- Determine season from season_periods
  SELECT s.id INTO v_season_id
  FROM seasons s
  JOIN season_periods sp ON sp.season_id = s.id
  WHERE s.is_active = true
    AND sp.year = EXTRACT(YEAR FROM p_date)
    AND (
      (sp.start_month < sp.end_month AND
       ((v_month = sp.start_month AND v_day >= sp.start_day) OR
        (v_month > sp.start_month AND v_month < sp.end_month) OR
        (v_month = sp.end_month AND v_day <= sp.end_day)))
      OR
      (sp.start_month > sp.end_month AND
       ((v_month = sp.start_month AND v_day >= sp.start_day) OR
        (v_month > sp.start_month) OR
        (v_month < sp.end_month) OR
        (v_month = sp.end_month AND v_day <= sp.end_day)))
      OR
      (sp.start_month = sp.end_month AND v_month = sp.start_month AND v_day BETWEEN sp.start_day AND sp.end_day)
    )
  LIMIT 1;

  -- Determine day type (weekday vs weekend + holidays)
  SELECT CASE
    WHEN public.is_pricing_weekend(p_date, array[0,6],p_room_type_id) THEN 
      (SELECT id FROM day_types WHERE slug = 'weekend' AND is_active = true LIMIT 1)
    WHEN EXISTS(SELECT 1 FROM holidays WHERE date = p_date) THEN 
      (SELECT id FROM day_types WHERE slug = 'weekend' AND is_active = true LIMIT 1)
    ELSE 
      (SELECT id FROM day_types WHERE slug = 'weekday' AND is_active = true LIMIT 1)
  END INTO v_day_type_id;

  -- Get price from seasonal_pricing
  IF v_season_id IS NOT NULL AND v_day_type_id IS NOT NULL THEN
    SELECT sp.price INTO v_price
    FROM seasonal_pricing sp
    WHERE sp.room_type_id = p_room_type_id
      AND sp.season_id = v_season_id
      AND sp.day_type_id = v_day_type_id;
  END IF;

  -- Fallback to base_price if not found
  IF v_price IS NULL THEN
    SELECT rt.base_price INTO v_price
    FROM room_types rt
    WHERE rt.id = p_room_type_id;
  END IF;

  RETURN QUERY SELECT v_price, v_season_id, v_day_type_id;
END;
$function$;

-- 6. Pricing cleanup uses fixed statements instead of SQL assembled at run time.
CREATE OR REPLACE FUNCTION public.get_room_type_pricing_cleanup_preview(p_type_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare r public.room_types%rowtype; v_units uuid[]; v_count integer; n integer; v_hash text; v_hashes jsonb:='{}'; v_counts jsonb:='{}'; v_anchor_ids uuid[];
begin
 if auth.uid() is null or not public.is_admin_new() then raise exception 'Admin authorization required' using errcode='42501'; end if;
 select * into r from public.room_types where id=p_type_id;
 if not found then raise exception 'Room type not found'; end if;
 select coalesce(array_agg(id order by id),'{}'::uuid[]),count(*) into v_units,v_count from public.room_units where room_type_id=p_type_id;
 if v_count>1 then raise exception 'Clear pricing is available only for room types with zero or one assigned unit'; end if;
 -- Fixed statements per table: no SQL is assembled at run time.
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.tactical_overrides x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('tactical_overrides',n);v_hashes:=v_hashes||jsonb_build_object('tactical_overrides',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.guest_composition_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('guest_composition_rules',n);v_hashes:=v_hashes||jsonb_build_object('guest_composition_rules',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.pricing_constraints x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('pricing_constraints',n);v_hashes:=v_hashes||jsonb_build_object('pricing_constraints',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.seasonal_pricing x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('seasonal_pricing',n);v_hashes:=v_hashes||jsonb_build_object('seasonal_pricing',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.rate_plan_anchors x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('rate_plan_anchors',n);v_hashes:=v_hashes||jsonb_build_object('rate_plan_anchors',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.channel_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('channel_rules',n);v_hashes:=v_hashes||jsonb_build_object('channel_rules',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.lead_time_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('lead_time_rules',n);v_hashes:=v_hashes||jsonb_build_object('lead_time_rules',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.occupancy_yield_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('occupancy_yield_rules',n);v_hashes:=v_hashes||jsonb_build_object('occupancy_yield_rules',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.meal_plan_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('meal_plan_rules',n);v_hashes:=v_hashes||jsonb_build_object('meal_plan_rules',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.cancellation_policy_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('cancellation_policy_rules',n);v_hashes:=v_hashes||jsonb_build_object('cancellation_policy_rules',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.rate_card_cache x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 v_counts:=v_counts||jsonb_build_object('rate_card_cache',n);v_hashes:=v_hashes||jsonb_build_object('rate_card_cache',v_hash);
 select array_agg(id) into v_anchor_ids from public.rate_plan_anchors where room_type_id=p_type_id or room_unit_id=any(v_units);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by id)::text,'[]')) into n,v_hash from public.rate_plan_anchor_versions x where anchor_id=any(v_anchor_ids);
 v_counts:=v_counts||jsonb_build_object('rate_plan_anchor_versions',n);v_hashes:=v_hashes||jsonb_build_object('rate_plan_anchor_versions',v_hash);
 select count(*),md5(coalesce(jsonb_agg(to_jsonb(x) order by override_id)::text,'[]')) into n,v_hash from public.rate_plan_managed_overrides x where anchor_id=any(v_anchor_ids) or override_id in(select id from tactical_overrides where room_type_id=p_type_id or room_unit_id=any(v_units));
 v_counts:=v_counts||jsonb_build_object('rate_plan_managed_overrides',n);v_hashes:=v_hashes||jsonb_build_object('rate_plan_managed_overrides',v_hash);
 select count(*),md5(coalesce(jsonb_agg(jsonb_build_object('id',id,'custom_pricing',custom_pricing) order by id)::text,'[]')) into n,v_hash from public.room_units where id=any(v_units) and custom_pricing is not null;
 v_counts:=v_counts||jsonb_build_object('unit_custom_pricing',n);v_hashes:=v_hashes||jsonb_build_object('unit_custom_pricing',v_hash);
 return jsonb_build_object('type_id',r.id,'name',r.name,'unit_count',v_count,'counts',v_counts,'base_price',r.base_price,'seasonal_pricing',r.seasonal_pricing,
 'fingerprint',md5(jsonb_build_array(r.id,r.name,r.base_price,r.seasonal_pricing,r.pricing_status,v_units,v_hashes)::text));
end $function$;

CREATE OR REPLACE FUNCTION public.clear_room_type_pricing(p_type_id uuid, p_confirmation_name text, p_expected_fingerprint text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_preview jsonb; v_units uuid[]; v_anchors uuid[]; v_other boolean;
begin
 if auth.uid() is null or not public.is_admin_new() then raise exception 'Admin authorization required' using errcode='42501'; end if;
 perform 1 from public.room_types where id=p_type_id for update;
 select coalesce(array_agg(id),'{}'::uuid[]) into v_units from public.room_units where room_type_id=p_type_id;
 perform 1 from public.room_units where id=any(v_units) for update;
 v_preview:=public.get_room_type_pricing_cleanup_preview(p_type_id);
 if p_confirmation_name is distinct from v_preview->>'name' or p_expected_fingerprint is distinct from v_preview->>'fingerprint' then
  raise exception 'Pricing or assignment changed, or confirmation does not match. Refresh the cleanup preview and confirm again';
 end if;
 select coalesce(array_agg(id),'{}'::uuid[]) into v_anchors from public.rate_plan_anchors where room_type_id=p_type_id or room_unit_id=any(v_units);
 -- Reject dependencies outside the preview scope instead of following a broad cascade.
 if exists(select 1 from public.rate_plan_anchors where source_override_id in(select id from tactical_overrides where room_type_id=p_type_id or room_unit_id=any(v_units)) and not(id=any(v_anchors))) then
  raise exception 'A rate outside this room type references these overrides; review that dependency before cleanup';
 end if;
 if exists(select 1 from public.rate_plan_managed_overrides m where m.anchor_id=any(v_anchors) and not exists(select 1 from public.tactical_overrides t where t.id=m.override_id and (t.room_type_id=p_type_id or t.room_unit_id=any(v_units)))) then
  raise exception 'This rate plan manages an override outside this room type; review ownership before cleanup';
 end if;
 if exists(select 1 from public.meal_supplement_versions where meal_plan_id in(select id from meal_plan_rules where room_type_id=p_type_id)) then
  raise exception 'Scoped meal plans have versioned supplements; review them separately before cleanup';
 end if;
 delete from public.rate_plan_managed_overrides where anchor_id=any(v_anchors) or override_id in(select id from tactical_overrides where room_type_id=p_type_id or room_unit_id=any(v_units));
 delete from public.rate_plan_anchor_versions where anchor_id=any(v_anchors);
 delete from public.rate_plan_anchors where id=any(v_anchors);
 -- Fixed statements per table: no SQL is assembled at run time.
 delete from public.tactical_overrides x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.guest_composition_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.pricing_constraints x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.seasonal_pricing x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.channel_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.lead_time_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.occupancy_yield_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.meal_plan_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.cancellation_policy_rules x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 delete from public.rate_card_cache x where x.room_type_id=p_type_id or (to_jsonb(x)->>'room_unit_id')=any(v_units::text[]);
 update public.room_units set custom_pricing=null where id=any(v_units) and custom_pricing is not null;
 update public.room_types set base_price=null,seasonal_pricing='{}'::jsonb,pricing_status='configuration_required' where id=p_type_id;
 return jsonb_build_object('cleared',true,'type_id',p_type_id,'name',v_preview->>'name','removed_counts',v_preview->'counts','pricing_status','configuration_required');
end $function$;

-- 7. Guest email delivery is woken with a single-use token instead of the public key.
CREATE TABLE public.guest_email_wake_tokens (
  token uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  expires_at timestamptz NOT NULL DEFAULT now() + interval '10 minutes'
);
GRANT ALL ON public.guest_email_wake_tokens TO service_role;
ALTER TABLE public.guest_email_wake_tokens ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service manages guest email wake tokens" ON public.guest_email_wake_tokens FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE OR REPLACE FUNCTION public.send_guest_email_wake() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,extensions AS $$
DECLARE r public.guest_email_runtime; v_token uuid;
BEGIN
  SELECT * INTO r FROM public.guest_email_runtime LIMIT 1;
  IF r.endpoint IS NULL THEN RETURN; END IF;
  DELETE FROM public.guest_email_wake_tokens WHERE expires_at < now();
  INSERT INTO public.guest_email_wake_tokens DEFAULT VALUES RETURNING token INTO v_token;
  PERFORM net.http_post(url:=r.endpoint,headers:=jsonb_build_object('Content-Type','application/json','apikey',r.publishable_key,'x-wake-token',v_token::text),body:='{}'::jsonb);
END $$;
REVOKE EXECUTE ON FUNCTION public.send_guest_email_wake() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.consume_guest_email_wake_token(p_token uuid) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_found boolean;
BEGIN
  WITH used AS (DELETE FROM public.guest_email_wake_tokens WHERE token = p_token AND expires_at > now() RETURNING 1)
  SELECT EXISTS (SELECT 1 FROM used) INTO v_found;
  RETURN v_found;
END $$;
REVOKE EXECUTE ON FUNCTION public.consume_guest_email_wake_token(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_guest_email_wake_token(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.wake_guest_email_delivery() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,extensions AS $$
BEGIN
  PERFORM public.send_guest_email_wake();
  RETURN NEW;
END $$;

SELECT cron.schedule('guest-email-automation', '0 * * * *', 'SELECT public.send_guest_email_wake();');