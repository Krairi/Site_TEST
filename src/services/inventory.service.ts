import { adaptInventoryItemUpsert } from '@/adapters/inventory.adapter';
import { callRpc } from '@/lib/rpc';
import type { InventoryItemUpsertInput, InventoryItemUpsertOutput } from '@/types';

export async function upsertInventoryItem(
  input: InventoryItemUpsertInput
): Promise<InventoryItemUpsertOutput> {
  const data = await callRpc<string>('rpc_inventory_item_upsert', {
    p_item_id: input.itemId ?? null,
    p_item_name: input.itemName,
    p_category: input.category ?? null,
    p_qty_on_hand: input.qtyOnHand ?? 0,
    p_unit: input.unit ?? 'unit',
    p_min_qty: input.minQty ?? 0,
  });

  return adaptInventoryItemUpsert(data);
}
