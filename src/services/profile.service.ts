import { callRpc } from '@/lib/rpc';
import type { HumanProfileUpsertInput, HumanProfileUpsertOutput } from '@/types';

export async function upsertHumanProfile(
  input: HumanProfileUpsertInput
): Promise<HumanProfileUpsertOutput> {
  const data = await callRpc<string>('rpc_human_profile_upsert', {
    p_profile_id: input.profileId ?? null,
    p_display_name: input.displayName,
    p_member_user_id: input.memberUserId ?? null,
    p_age_years: input.ageYears ?? null,
    p_weight_kg: input.weightKg ?? null,
    p_height_cm: input.heightCm ?? null,
    p_pregnancy: input.pregnancy ?? false,
    p_diabetes: input.diabetes ?? false,
    p_halal: input.halal ?? false,
    p_no_pork: input.noPork ?? false,
    p_allergies: input.allergies ?? [],
    p_preferences: input.preferences ?? {},
  });

  return {
    profile_id: data,
  };
}
