import type { InventoryItemUpsertOutput } from '@/types';

export function adaptInventoryItemUpsert(payload: unknown): InventoryItemUpsertOutput {
  return {
    item_id: String(payload ?? ''),
  };
}
