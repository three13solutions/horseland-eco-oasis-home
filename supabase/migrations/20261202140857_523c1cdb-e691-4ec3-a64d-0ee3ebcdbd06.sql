DO $$
DECLARE
 source public.rate_plan_anchors%rowtype;
 converted public.rate_plan_anchors%rowtype;
 night date;
 meal_amount numeric;
 saved integer := 0;
BEGIN
 LOCK TABLE public.rate_plan_anchors, public.room_types, public.room_units, public.pricing_preservation_periods, public.meal_supplement_versions IN SHARE ROW EXCLUSIVE MODE;
 FOR source IN SELECT a.* FROM public.rate_plan_anchors a JOIN public.room_types r ON r.id=a.room_type_id
 WHERE a.id IN ('ae5268df-5dad-4b17-8c6a-f9ef44e05a60'::uuid,'db06431e-3a71-4d0a-87ca-05672fa16da8'::uuid)
 AND r.name IN ('Superior','Deluxe') AND a.is_active AND a.verified_basis AND a.source_meal_plan_code='FB'
 AND a.source_override_id IS NULL AND a.room_unit_id IS NULL AND a.included_adults=2 AND a.quoted_nights=1 AND a.day_type='all'
 AND a.start_date<='2026-12-24' AND (a.end_date IS NULL OR a.end_date>='2027-01-01')
 LOOP
  FOR night IN SELECT d::date FROM generate_series('2026-12-24'::date,'2027-01-01'::date,interval '1 day') d LOOP
   IF public.get_pricing_preservation_policy(source.room_type_id,night) IS NOT NULL THEN
    RAISE EXCEPTION 'Room type % still has protected pricing on %',source.room_type_id,night;
   END IF;
   IF EXISTS(SELECT 1 FROM public.rate_plan_anchors a WHERE a.room_type_id=source.room_type_id AND a.is_active AND a.verified_basis AND a.source_meal_plan_code='RO' AND a.room_unit_id IS NULL AND (a.start_date IS NULL OR a.start_date<=night) AND (a.end_date IS NULL OR a.end_date>=night)) THEN
    RAISE EXCEPTION 'Room Only pricing already exists for % on %; refresh before conversion',source.room_type_id,night;
   END IF;
   SELECT m.amount INTO meal_amount FROM public.meal_supplement_versions m
   WHERE m.plan_code=source.source_meal_plan_code AND m.effective_from<=night
   ORDER BY m.effective_from DESC,m.recorded_at DESC,m.id LIMIT 1;
   IF meal_amount IS NULL OR source.amount/source.quoted_nights-meal_amount*source.included_adults<0 THEN
    RAISE EXCEPTION 'Missing or invalid approved meal basis for % on %',source.room_type_id,night;
   END IF;
   converted:=source;
   converted.id:=gen_random_uuid();
   converted.name:='Room Rate Management · festive Room Only · '||night;
   converted.source_meal_plan_code:='RO';
   converted.amount:=round(source.amount-meal_amount*source.included_adults*source.quoted_nights,2);
   converted.start_date:=night;converted.end_date:=night;
   converted.priority:=200;
   converted.created_at:=now();converted.updated_at:=now();
   INSERT INTO public.rate_plan_anchors SELECT (converted).*;
   saved:=saved+1;
  END LOOP;
 END LOOP;
 IF saved<>18 THEN RAISE EXCEPTION 'Expected both festive room types (18 nights), converted %; no changes applied',saved; END IF;
END $$;