import type { ShoppingItemUpsertOutput, ShoppingRebuildOutput } from '@/types';

export function adaptShoppingItemUpsert(payload: unknown): ShoppingItemUpsertOutput {
  return {
    shopping_item_id: String(payload ?? ''),
  };
}

export function adaptShoppingRebuild(payload: unknown): ShoppingRebuildOutput {
  return {
    raw: payload ?? null,
  };
}
