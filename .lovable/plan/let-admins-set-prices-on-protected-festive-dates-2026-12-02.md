# Let admins set prices on protected festive dates

## Problem
Basement Hideouts has an active festive protection (24 Dec 2026 – 1 Jan 2027). Room Rate Management (Weekly and Bulk) blocks every date it covers, and no admin screen can turn it off. Right now nobody can change prices on those dates.

## What changes
1. **Show protected periods in Room Rate Management.** A small "Protected pricing periods" panel lists each active protection: room type, dates and name.
2. **"Unlock" action.** Each protection gets an Unlock button. A confirmation explains that the current festive prices stop being locked, and that bookings already made keep their price.
3. Once a period is unlocked, its dates can be edited in the Weekly view and in Bulk Rate Update like any other day. The prices you enter then apply to the website and booking engine.
4. Unlocking is recorded in Activity Logs. The period is switched off, not deleted, so it stays in history.

## Technical details
- New admin-checked RPC `unlock_pricing_preservation_period(period_id)`. It sets `pricing_preservation_periods.is_active = false` and then refreshes room-type pricing state. The existing audit trigger logs the change.
- A read RPC (or admin select) lists the active periods for the visible room types.
- The UI panel goes in `RoomRateManagement.tsx`. After an unlock, the weekly grid and the bulk preview are refetched.
- No change to pricing calculation, other room types or existing bookings.
