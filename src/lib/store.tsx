'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { DB, Table, Request } from './types';
import { seed } from '../data/seed';

type Row = { id: string };
export interface Remote { put: (t: Table, rows: Row[]) => Promise<void>; remove: (t: Table, ids: string[]) => Promise<void>; submit: (r: Request) => Promise<void> }
interface Store {
  db: DB; demo: boolean; ready: boolean;
  put: (t: Table, row: object | object[], action?: string) => void; remove: (t: Table, ids: string | string[], action?: string) => void;
  submit: (r: Request) => Promise<void>; reset: () => void; toast: (m: string) => void; message: string; who: string; setWho: (w: string) => void;
}
const Ctx = createContext<Store>(null!);
export const useStore = () => useContext(Ctx);
export const useDB = () => useContext(Ctx).db;

// Démo : IndexedDB du navigateur, sur l'appareil de la personne. En production, tout passe par `remote` (Supabase).
const KEY = 'alx-demo-v1';
const idb = (): Promise<IDBDatabase> => new Promise((ok, no) => { const r = indexedDB.open(KEY, 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const load = async (): Promise<DB | null> => { try { const d = await idb(); return await new Promise(ok => { const q = d.transaction('s').objectStore('s').get('db'); q.onsuccess = () => ok(q.result ?? null); q.onerror = () => ok(null); }); } catch { return null; } };
const save = async (db: DB | null) => { try { const s = (await idb()).transaction('s', 'readwrite').objectStore('s'); db ? s.put(db, 'db') : s.delete('db'); } catch { /* navigation privée : la session reste en mémoire */ } };

export function StoreProvider({ initial, remote, children }: { initial?: DB; remote?: Remote; children: ReactNode }) {
  const [db, setDb] = useState<DB>(initial ?? seed); const [ready, setReady] = useState(!!remote); const [message, setMsg] = useState(''); const [who, setWho] = useState('Administrateur');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined); const demo = !remote;
  useEffect(() => { if (!demo) return; let alive = true; load().then(d => { if (alive) { if (d) setDb({ ...seed, ...d }); setReady(true); } }); return () => { alive = false; }; }, [demo]);
  useEffect(() => { if (remote && initial) setDb(initial); }, [remote, initial]);
  useEffect(() => { if (demo && ready && db !== seed) void save(db); }, [db, demo, ready]);
  const toast = useCallback((m: string) => { setMsg(m); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(''), 3200); }, []);
  const log = (d: DB, action?: string): DB => action ? { ...d, audit_logs: [{ id: crypto.randomUUID(), at: new Date().toISOString(), who, action }, ...d.audit_logs].slice(0, 300) } : d;
  const guard = (p: Promise<void>) => p.catch(e => toast(`Enregistrement refusé : ${e?.message ?? 'erreur inconnue'}. Rechargez la page.`));
  const value = useMemo<Store>(() => ({
    db, demo, ready, message, toast, who, setWho,
    put(t, row, action) {
      const rows = (Array.isArray(row) ? row : [row]) as Row[];
      setDb(d => { const m = new Map((d[t] as Row[]).map(x => [x.id, x])); rows.forEach(r => m.set(r.id, r)); return log({ ...d, [t]: [...m.values()] } as DB, action); });
      if (remote) void guard(remote.put(t, rows)); if (action) toast(action);
    },
    remove(t, ids, action) {
      const s = new Set(Array.isArray(ids) ? ids : [ids]);
      setDb(d => log({ ...d, [t]: (d[t] as Row[]).filter(x => !s.has(x.id)) } as DB, action));
      if (remote) void guard(remote.remove(t, [...s])); if (action) toast(action);
    },
    async submit(r) { if (remote) await remote.submit(r); else setDb(d => ({ ...d, requests: [r, ...d.requests] })); },
    reset() { void save(null); setDb(seed); toast('Démonstration réinitialisée'); },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [db, demo, ready, message, who, remote]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
