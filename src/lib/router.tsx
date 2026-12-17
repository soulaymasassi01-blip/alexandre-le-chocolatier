'use client';
import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from 'react';
export interface Route { path: string; query: URLSearchParams; go: (to: string, replace?: boolean) => void; href: (to: string) => string }
const Ctx = createContext<Route>({ path: '/', query: new URLSearchParams(), go: () => {}, href: s => s });
export const RouteProvider = ({ value, children }: { value: Route; children: ReactNode }) => <Ctx.Provider value={value}>{children}</Ctx.Provider>;
export const useRoute = () => useContext(Ctx);
/** Lien unique pour les deux coques (Next.js et démo autonome). */
export function A({ to, children, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const r = useRoute();
  if (/^(https?:|tel:|mailto:)/.test(to)) return <a href={to} {...(/^http/.test(to) ? { target: '_blank', rel: 'noopener noreferrer' } : {})} onClick={onClick} {...rest}>{children}</a>;
  return <a href={r.href(to)} {...rest} onClick={e => { onClick?.(e); if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); r.go(to); }}>{children}</a>;
}
