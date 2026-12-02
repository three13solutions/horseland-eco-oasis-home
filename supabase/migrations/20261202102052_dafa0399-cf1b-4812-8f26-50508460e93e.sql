CREATE OR REPLACE FUNCTION public.unlock_pricing_preservation_period(p_period_id uuid)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NOT public.is_admin_new() THEN RAISE EXCEPTION 'Only admins can unlock protected pricing periods'; END IF;
  UPDATE public.pricing_preservation_periods SET is_active = false WHERE id = p_period_id AND is_active;
  IF NOT FOUND THEN RAISE EXCEPTION 'Protected pricing period not found or already unlocked'; END IF;
END $$;
REVOKE ALL ON FUNCTION public.unlock_pricing_preservation_period(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.unlock_pricing_preservation_period(uuid) TO authenticated, service_role;