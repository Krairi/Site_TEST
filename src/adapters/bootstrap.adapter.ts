import type { ActiveHouseholdContext, HouseholdListItem } from '@/types';

export function adaptHouseholdList(payload: unknown): HouseholdListItem[] {
  if (!Array.isArray(payload)) return [];

  return payload
    .map((item) => {
      const p = item as Partial<HouseholdListItem>;
      if (!p.household_id || !p.household_name || !p.role) return null;

      return {
        household_id: p.household_id,
        household_name: p.household_name,
        role: p.role,
        is_active: Boolean(p.is_active),
      };
    })
    .filter(Boolean) as HouseholdListItem[];
}

export function resolveActiveHouseholdContext(
  activeHouseholdId: string | null,
  householdList: HouseholdListItem[]
): ActiveHouseholdContext | null {
  if (!activeHouseholdId) return null;

  const exact = householdList.find((item) => item.household_id === activeHouseholdId);
  if (!exact) return null;

  return {
    householdId: exact.household_id,
    householdName: exact.household_name,
    role: exact.role,
    isActive: exact.is_active,
  };
}
