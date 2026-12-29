import { useMemo, useState } from 'react';
import { Check, ListChecks, Pencil, Plus, Trash2, X, RotateCcw } from 'lucide-react';
import { DEFAULT_CHECKLIST, migrateChecklist, type ChecklistCategory } from '@/data/checklist';
import { PageShell } from '@/components/Navigation';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

export function ChecklistPage() {
  const [categories, setCategories] = useLocalStorage<ChecklistCategory[]>('checklist', DEFAULT_CHECKLIST, migrateChecklist);
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState('');
  const [editing, setEditing] = useState<{ catId: string; itemId: string; label: string } | null>(null);

  const total = useMemo(() => categories.reduce((n, c) => n + c.items.length, 0), [categories]);
  const done = useMemo(
    () => categories.reduce((n, c) => n + c.items.filter((i) => i.done).length, 0),
    [categories]
  );
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  const toggleItem = (catId: string, itemId: string) =>
    setCategories((cats) =>
      cats.map((c) =>
        c.id === catId
          ? { ...c, items: c.items.map((i) => (i.id === itemId ? { ...i, done: !i.done } : i)) }
          : c
      )
    );

  const addItem = (catId: string) => {
    const label = newLabel.trim();
    if (!label) return;
    setCategories((cats) =>
      cats.map((c) =>
        c.id === catId
          ? { ...c, items: [...c.items, { id: `${catId}-custom-${Date.now()}`, label, done: false }] }
          : c
      )
    );
    setNewLabel('');
  };

  const deleteItem = (catId: string, itemId: string) =>
    setCategories((cats) =>
      cats.map((c) =>
        c.id === catId ? { ...c, items: c.items.filter((i) => i.id !== itemId) } : c
      )
    );

  const renameItem = () => {
    if (!editing) return;
    const label = editing.label.trim();
    if (!label) return;
    setCategories((cats) =>
      cats.map((c) =>
        c.id === editing.catId
          ? { ...c, items: c.items.map((i) => (i.id === editing.itemId ? { ...i, label } : i)) }
          : c
      )
    );
    setEditing(null);
  };

  const resetAll = () => {
    if (window.confirm('Reset the whole checklist to the original list? This clears all ticks and custom items.')) {
      setCategories(DEFAULT_CHECKLIST);
    }
  };

  return (
    <PageShell>
      <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
            <ListChecks className="h-4 w-4" /> Shared Preparation
          </p>
          <h1 className="section-title mt-1">Travel Checklist</h1>
          <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
            Saved on this device — tick items as you pack. Add anything the family remembers.
          </p>
        </div>
        <button
          onClick={resetAll}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-forest/20 px-4 py-2 text-xs font-semibold text-charcoal/70 transition-colors hover:border-forest dark:border-white/20 dark:text-ivory/70 no-print"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="font-serif text-lg font-semibold text-forest dark:text-ivory">
            {done} of {total} packed
          </p>
          <p className="font-serif text-2xl font-bold text-gold-dark">{pct}%</p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-forest/10 dark:bg-white/10">
          <div className="h-full rounded-full bg-gold-gradient transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {categories.map((cat) => {
          const catDone = cat.items.filter((i) => i.done).length;
          return (
            <section key={cat.id} className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-semibold text-forest dark:text-ivory">{cat.name}</h2>
                <span className="rounded-full bg-forest/10 px-2.5 py-1 text-xs font-semibold text-forest dark:bg-white/10 dark:text-ivory">
                  {catDone}/{cat.items.length}
                </span>
              </div>

              <ul className="mt-4 space-y-1">
                {cat.items.map((item) => (
                  <li key={item.id} className="group flex items-center gap-2.5 rounded-lg px-1 py-1.5 transition-colors hover:bg-forest/5 dark:hover:bg-white/5">
                    <button
                      onClick={() => toggleItem(cat.id, item.id)}
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors',
                        item.done
                          ? 'border-transparent bg-forest text-ivory dark:bg-gold dark:text-forest-950'
                          : 'border-forest/30 dark:border-white/30'
                      )}
                      aria-label={item.done ? `Mark ${item.label} as not done` : `Mark ${item.label} as done`}
                      aria-pressed={item.done}
                    >
                      {item.done && <Check className="h-3.5 w-3.5" />}
                    </button>

                    {editing && editing.catId === cat.id && editing.itemId === item.id ? (
                      <span className="flex flex-1 items-center gap-1.5">
                        <input
                          value={editing.label}
                          onChange={(e) => setEditing({ ...editing, label: e.target.value })}
                          onKeyDown={(e) => e.key === 'Enter' && renameItem()}
                          className="w-full rounded-md border border-forest/30 bg-transparent px-2 py-1 text-sm dark:border-white/30"
                          autoFocus
                        />
                        <button onClick={renameItem} className="text-forest dark:text-gold" aria-label="Save"><Check className="h-4 w-4" /></button>
                        <button onClick={() => setEditing(null)} aria-label="Cancel"><X className="h-4 w-4" /></button>
                      </span>
                    ) : (
                      <>
                        <span className={cn('flex-1 text-sm', item.done && 'text-charcoal/40 line-through dark:text-ivory/40')}>
                          {item.label}
                        </span>
                        <span className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100 no-print">
                          <button
                            onClick={() => setEditing({ catId: cat.id, itemId: item.id, label: item.label })}
                            className="p-1 text-charcoal/40 hover:text-forest dark:hover:text-gold"
                            aria-label={`Edit ${item.label}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => deleteItem(cat.id, item.id)}
                            className="p-1 text-charcoal/40 hover:text-red-600"
                            aria-label={`Delete ${item.label}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ul>

              {addingTo === cat.id ? (
                <div className="mt-3 flex items-center gap-1.5">
                  <input
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addItem(cat.id)}
                    placeholder="Item name"
                    className="w-full rounded-md border border-forest/30 bg-transparent px-2.5 py-1.5 text-sm dark:border-white/30"
                    autoFocus
                  />
                  <button onClick={() => addItem(cat.id)} className="btn-primary px-3 py-1.5 text-xs" aria-label="Add item">
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => { setAddingTo(null); setNewLabel(''); }} aria-label="Cancel">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setAddingTo(cat.id); setNewLabel(''); }}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-gold-dark dark:text-gold no-print"
                >
                  <Plus className="h-3.5 w-3.5" /> Add item
                </button>
              )}
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
