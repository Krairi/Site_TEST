import { callRpc } from '@/lib/rpc';
import type { CreateHouseholdInput, CreateHouseholdOutput } from '@/types';

export async function createHousehold(input: CreateHouseholdInput): Promise<CreateHouseholdOutput> {
  const data = await callRpc<string>('rpc_household_create', {
    p_name: input.name,
  });

  return {
    household_id: data,
  };
}
