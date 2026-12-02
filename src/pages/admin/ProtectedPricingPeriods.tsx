import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Lock, Unlock } from 'lucide-react';
import { toast } from 'sonner';

type Period = { id: string; name: string; start_date: string; end_date: string; room_types: { name: string } | null };
const fmt = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function ProtectedPricingPeriods() {
  const client = useQueryClient();
  const [target, setTarget] = useState<Period | null>(null);
  const query = useQuery({
    queryKey: ['protected-pricing-periods'],
    queryFn: async () => {
      const { data, error } = await supabase.from('pricing_preservation_periods').select('id,name,start_date,end_date,room_types(name)').eq('is_active', true).order('start_date');
      if (error) throw error;
      return (data ?? []) as unknown as Period[];
    },
  });
  const unlock = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase.rpc as any)('unlock_pricing_preservation_period', { p_period_id: id });
      if (error) throw error;
    },
    onSuccess: async () => { setTarget(null); await client.invalidateQueries(); toast.success('Dates unlocked. You can now set prices for them.'); },
    onError: (e: Error) => toast.error(e.message || 'Could not unlock these dates.'),
  });
  if (query.isError) return <Alert variant="destructive"><AlertDescription>Protected pricing periods could not be loaded.</AlertDescription></Alert>;
  if (!query.data?.length) return null;
  return <div className="rounded-lg border bg-muted/30 p-3 space-y-2">
    <div className="flex items-center gap-2 text-sm font-medium"><Lock className="h-4 w-4" />Protected pricing periods</div>
    <p className="text-xs text-muted-foreground">Prices on these dates are locked and can't be edited below. Unlock a period to set new prices.</p>
    <ul className="space-y-1">{query.data.map(p => <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded border bg-background px-3 py-2 text-sm">
      <span><strong>{p.room_types?.name ?? 'Room type'}</strong> · {fmt(p.start_date)} – {fmt(p.end_date)} <span className="text-muted-foreground">· {p.name}</span></span>
      <Button size="sm" variant="outline" onClick={() => setTarget(p)}><Unlock className="mr-1 h-4 w-4" />Unlock</Button>
    </li>)}</ul>
    <Dialog open={!!target} onOpenChange={o => !o && setTarget(null)}><DialogContent>
      <DialogHeader><DialogTitle>Unlock protected dates?</DialogTitle>
        <DialogDescription>{target && <>{target.room_types?.name} · {fmt(target.start_date)} – {fmt(target.end_date)}. The current festive prices will no longer be locked, and you can set new prices in the Weekly view or Bulk Rate Update. Existing bookings keep their price. This is recorded in Activity Logs.</>}</DialogDescription></DialogHeader>
      <DialogFooter><Button variant="outline" onClick={() => setTarget(null)}>Cancel</Button><Button disabled={unlock.isPending} onClick={() => target && unlock.mutate(target.id)}>{unlock.isPending ? 'Unlocking…' : 'Unlock dates'}</Button></DialogFooter>
    </DialogContent></Dialog>
  </div>;
}
