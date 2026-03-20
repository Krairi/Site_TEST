import { adaptDashboardSummary } from '@/adapters/dashboard.adapter';
import { callRpc } from '@/lib/rpc';
import type { DashboardSummary } from '@/types';

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const data = await callRpc<unknown>('rpc_dashboard_summary');
  return adaptDashboardSummary(data);
}
