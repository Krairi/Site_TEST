import { adaptShoppingItemUpsert, adaptShoppingRebuild } from '@/adapters/shopping.adapter';
import { callRpc } from '@/lib/rpc';
import type {
  ShoppingItemUpsertInput,
  ShoppingItemUpsertOutput,
  ShoppingRebuildOutput,
} from '@/types';

export async function upsertShoppingItem(
  input: ShoppingItemUpsertInput
): Promise<ShoppingItemUpsertOutput> {
  const data = await callRpc<string>('rpc_shopping_item_upsert', {
    p_shopping_item_id: input.shoppingItemId ?? null,
    p_inventory_item_id: input.inventoryItemId ?? null,
    p_label: input.label,
    p_needed_qty: input.neededQty ?? 0,
    p_unit: input.unit ?? 'unit',
    p_source: input.source ?? null,
  });

  return adaptShoppingItemUpsert(data);
}

export async function rebuildShoppingList(): Promise<ShoppingRebuildOutput> {
  const data = await callRpc<unknown>('rpc_shopping_list_rebuild');
  return adaptShoppingRebuild(data);
}
