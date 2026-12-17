import { useEffect, useMemo, useState } from 'react'; import { createRoot } from 'react-dom/client';
import '@fontsource/sorts-mill-goudy/latin-400.css'; import '@fontsource/sorts-mill-goudy/latin-400-italic.css'; import '@fontsource/montserrat/latin-400.css'; import '@fontsource/montserrat/latin-500.css'; import '@fontsource/montserrat/latin-600.css';
import '../src/site.css'; import '../src/admin.css';
import App from '../src/site/App'; import Admin from '../src/admin/Admin'; import { StoreProvider } from '../src/lib/store'; import { RouteProvider } from '../src/lib/router';
const files = import.meta.glob('../public/img/*', { eager: true, query: '?inline', import: 'default' }) as Record<string, string>;
globalThis.__ALX_IMG = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.split('/').pop()!, v]));
// Navigation par ancre : fonctionne aussi quand le fichier est ouvert directement depuis l'ordinateur.
const read = () => { const h = location.hash.replace(/^#/, '') || '/'; const [p, q] = h.split('#')[0].split('?'); return { path: decodeURIComponent(p), q: q ?? '' }; };
function Root() {
  const [s, set] = useState(read); useEffect(() => { const f = () => set(read()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const route = useMemo(() => ({ path: s.path, query: new URLSearchParams(s.q), href: (t: string) => '#' + t, go: (t: string, r?: boolean) => { const u = '#' + t; if (r) { history.replaceState(null, '', u); set(read()); } else location.hash = u; } }), [s]);
  return <RouteProvider value={route}>{s.path.startsWith('/admin') ? <Admin /> : <App />}</RouteProvider>;
}
createRoot(document.getElementById('root')!).render(<StoreProvider><Root /></StoreProvider>);
