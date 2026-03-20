import type { UUID } from './common';

export type InventoryItemUpsertInput = {
  itemId?: UUID | null;
  itemName: string;
  category?: string | null;
  qtyOnHand?: number | null;
  unit?: string | null;
  minQty?: number | null;
};

export type InventoryItemUpsertOutput = {
  item_id: UUID;
};
