import type { UUID } from './common';

export type ShoppingItemUpsertInput = {
  shoppingItemId?: UUID | null;
  inventoryItemId?: UUID | null;
  label: string;
  neededQty?: number | null;
  unit?: string | null;
  source?: string | null;
};

export type ShoppingItemUpsertOutput = {
  shopping_item_id: UUID;
};

export type ShoppingRebuildOutput = {
  raw: unknown;
};
