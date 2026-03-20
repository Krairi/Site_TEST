import { adaptHouseholdList, resolveActiveHouseholdContext } from '@/adapters/bootstrap.adapter';
import { callRpc } from '@/lib/rpc';
import type { ActiveHouseholdContext, HouseholdListItem, UUID } from '@/types';

export async function getActiveHouseholdId(): Promise<UUID | null> {
  const data = await callRpc<UUID | null>('rpc_user_active_household');
  return data ?? null;
}

export async function getHouseholdList(): Promise<HouseholdListItem[]> {
  const data = await callRpc<unknown>('rpc_household_list');
  return adaptHouseholdList(data);
}

export async function bootstrapActiveHouseholdContext(): Promise<ActiveHouseholdContext | null> {
  await callRpc<unknown>('rpc_user_bootstrap');

  const [activeHouseholdId, householdList] = await Promise.all([
    getActiveHouseholdId(),
    getHouseholdList(),
  ]);

  return resolveActiveHouseholdContext(activeHouseholdId, householdList);
}
