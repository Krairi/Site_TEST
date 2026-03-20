import { useState } from 'react';
import { useAppContext } from '@/providers/AppContextProvider';
import { upsertInventoryItem } from '@/services/inventory.service';

export function InventoryPage() {
  const { activeHousehold } = useAppContext();
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('');
  const [qtyOnHand, setQtyOnHand] = useState('0');
  const [unit, setUnit] = useState('unit');
  const [minQty, setMinQty] = useState('0');
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessId(null);

    try {
      const result = await upsertInventoryItem({
        itemId: null,
        itemName,
        category: category || null,
        qtyOnHand: qtyOnHand ? Number(qtyOnHand) : 0,
        unit: unit || 'unit',
        minQty: minQty ? Number(minQty) : 0,
      });

      setSuccessId(result.item_id);
      setItemName('');
      setCategory('');
      setQtyOnHand('0');
      setUnit('unit');
      setMinQty('0');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Inventory upsert failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="shell-header">
        <div>
          <p className="eyebrow">DOMYLI</p>
          <h1 className="title-lg">Inventory</h1>
          <p className="muted">{activeHousehold ? `Foyer actif : ${activeHousehold.householdName}` : 'Aucun foyer actif'}</p>
        </div>
      </header>

      <main className="shell-content">
        <div className="panel">
          <div className="stack-md">
            <div><p className="muted">Ajout / mise à jour d’un item d’inventaire</p></div>
            <form onSubmit={handleSubmit} className="stack-sm">
              <label className="field"><span>Nom de l’item</span><input type="text" required value={itemName} onChange={(e) => setItemName(e.target.value)} placeholder="Riz" /></label>
              <label className="field"><span>Catégorie</span><input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Épicerie" /></label>
              <label className="field"><span>Quantité en stock</span><input type="number" step="0.1" min={0} value={qtyOnHand} onChange={(e) => setQtyOnHand(e.target.value)} /></label>
              <label className="field"><span>Unité</span><input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="kg" /></label>
              <label className="field"><span>Seuil minimum</span><input type="number" step="0.1" min={0} value={minQty} onChange={(e) => setMinQty(e.target.value)} /></label>
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Enregistrement...' : 'Enregistrer l’item'}</button>
            </form>
            {successId ? <div className="notice success">Item enregistré avec succès. ID : {successId}</div> : null}
            {error ? <div className="notice error">{error}</div> : null}
          </div>
        </div>
      </main>
    </div>
  );
}
