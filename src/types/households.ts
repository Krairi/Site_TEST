import type { HouseholdRole, UUID } from './common';

export type HouseholdListItem = {
  household_id: UUID;
  household_name: string;
  role: HouseholdRole | string;
  is_active: boolean;
};

export type ActiveHouseholdContext = {
  householdId: UUID;
  householdName: string;
  role: HouseholdRole | string;
  isActive: boolean;
};

export type CreateHouseholdInput = {
  name: string;
};

export type CreateHouseholdOutput = {
  household_id: UUID;
};
