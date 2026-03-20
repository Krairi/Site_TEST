import { useState } from 'react';
import { useAppContext } from '@/providers/AppContextProvider';
import { rebuildShoppingList, upsertShoppingItem } from '@/services/shopping.service';

export function ShoppingPage() {
  const { activeHousehold } = useAppContext();
  const [label, setLabel] = useState('');
  const [neededQty, setNeededQty] = useState('1');
  const [unit, setUnit] = useState('unit');
  const [source, setSource] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);
  const [rebuildLoading, setRebuildLoading] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [rebuildResult, setRebuildResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaveLoading(true);
    setError(null);
    setSuccessId(null);

    try {
      const result = await upsertShoppingItem({
        shoppingItemId: null,
        inventoryItemId: null,
        label,
        neededQty: neededQty ? Number(neededQty) : 0,
        unit: unit || 'unit',
        source: source || null,
      });

      setSuccessId(result.shopping_item_id);
      setLabel('');
      setNeededQty('1');
      setUnit('unit');
      setSource('');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Shopping upsert failed');
    } finally {
      setSaveLoading(false);
    }
  }

  async function handleRebuild() {
    setRebuildLoading(true);
    setError(null);
    setRebuildResult(null);

    try {
      const result = await rebuildShoppingList();
      setRebuildResult(JSON.stringify(result.raw, null, 2));
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Shopping rebuild failed');
    } finally {
      setRebuildLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="shell-header">
        <div>
          <p className="eyebrow">DOMYLI</p>
          <h1 className="title-lg">Shopping</h1>
          <p className="muted">{activeHousehold ? `Foyer actif : ${activeHousehold.householdName}` : 'Aucun foyer actif'}</p>
        </div>
      </header>

      <main className="shell-content">
        <div className="panel">
          <div className="stack-md">
            <div><p className="muted">Ajout d’un item de shopping</p></div>
            <form onSubmit={handleSave} className="stack-sm">
              <label className="field"><span>Libellé</span><input type="text" required value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Lait" /></label>
              <label className="field"><span>Quantité nécessaire</span><input type="number" step="0.1" min={0} value={neededQty} onChange={(e) => setNeededQty(e.target.value)} /></label>
              <label className="field"><span>Unité</span><input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="L" /></label>
              <label className="field"><span>Source</span><input type="text" value={source} onChange={(e) => setSource(e.target.value)} placeholder="manual" /></label>
              <button className="btn btn-primary" type="submit" disabled={saveLoading}>{saveLoading ? 'Enregistrement...' : 'Enregistrer l’item shopping'}</button>
            </form>
            <div className="toolbar-row">
              <button className="btn" onClick={() => void handleRebuild()} disabled={rebuildLoading}>{rebuildLoading ? 'Rebuild...' : 'Reconstruire la liste de courses'}</button>
            </div>
            {successId ? <div className="notice success">Item shopping enregistré. ID : {successId}</div> : null}
            {rebuildResult ? (
              <div className="panel panel-inner">
                <div className="stack-sm">
                  <p className="muted">Résultat brut de rpc_shopping_list_rebuild()</p>
                  <pre className="json-block">{rebuildResult}</pre>
                </div>
              </div>
            ) : null}
            {error ? <div className="notice error">{error}</div> : null}
          </div>
        </div>
      </main>
    </div>
  );
}
