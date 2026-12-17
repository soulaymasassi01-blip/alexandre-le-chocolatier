'use client';
import { useMemo } from 'react'; import { usePathname, useRouter, useSearchParams } from 'next/navigation'; import App from '../site/App'; import Admin from '../admin/Admin'; import { StoreProvider, type Remote } from './store'; import { RouteProvider } from './router'; import type { DB } from './types'; import { putRows, removeRows, signOut, submitRequest } from './actions';
const remote: Remote = { put: putRows, remove: removeRows, submit: submitRequest };
export default function NextShell({ db, live, admin, role }: { db: DB; live: boolean; admin?: boolean; role?: string }) {
  const path = usePathname(); const q = useSearchParams().toString(); const r = useRouter();
  const route = useMemo(() => ({ path: path.length > 1 ? path.replace(/\/$/, '') : path, query: new URLSearchParams(q), href: (t: string) => t, go: (t: string, rep?: boolean) => rep ? r.replace(t, { scroll: false }) : r.push(t) }), [path, q, r]);
  return <StoreProvider initial={db} remote={live ? remote : undefined}><RouteProvider value={route}>{admin ? <Admin role={role} onSignOut={() => void signOut()} /> : <App />}</RouteProvider></StoreProvider>;
}
