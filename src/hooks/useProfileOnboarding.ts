import { useCallback, useState } from 'react';
import { upsertHumanProfile } from '@/services/profile.service';
import type { HumanProfileUpsertInput, HumanProfileUpsertOutput } from '@/types';

export function useProfileOnboarding() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const submit = useCallback(async (input: HumanProfileUpsertInput): Promise<HumanProfileUpsertOutput> => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const result = await upsertHumanProfile(input);
      setSuccess(true);
      return result;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Profile onboarding failed');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, success, submit };
}
