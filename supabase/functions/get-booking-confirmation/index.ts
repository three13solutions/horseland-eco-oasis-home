import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { booking_id } = await req.json()

    // Public lookups only accept the unguessable reference issued at checkout (HL- + 32 hex characters).
    // Any other reference format must be read by a signed-in admin instead.
    if (typeof booking_id !== 'string' || !/^HL-[0-9a-f]{32}$/.test(booking_id)) {
      return new Response(JSON.stringify({ error: 'Booking not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { data, error } = await supabase
      .from('bookings')
      // Only what the confirmation page shows; internal notes, unit assignment and guest records stay private.
      .select(`id, booking_id, guest_name, guest_email, guest_phone, check_in, check_out, guests_count, guest_counts, guest_policy_snapshot, total_amount, payment_status, payment_method, payment_id, payment_order_id, room_cost, meal_cost, meal_plan_code, cancellation_policy_code, rate_breakdown, created_at, room_type:room_types(name, description)`)
      .eq('booking_id', booking_id)
      .maybeSingle()

    if (error) throw error
    if (!data) {
      return new Response(JSON.stringify({ error: 'Booking not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    return new Response(JSON.stringify({ booking: data }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('get-booking-confirmation error:', error)
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})
