import type { DashboardSummary } from '@/types';

export function adaptDashboardSummary(payload: unknown): DashboardSummary {
  return {
    summary: payload ?? null,
  };
}
