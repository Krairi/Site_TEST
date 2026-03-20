import type { UUID } from './common';

export type HumanProfileUpsertInput = {
  profileId?: UUID | null;
  displayName: string;
  memberUserId?: UUID | null;
  ageYears?: number | null;
  weightKg?: number | null;
  heightCm?: number | null;
  pregnancy?: boolean;
  diabetes?: boolean;
  halal?: boolean;
  noPork?: boolean;
  allergies?: unknown;
  preferences?: unknown;
};

export type HumanProfileUpsertOutput = {
  profile_id: UUID;
};
