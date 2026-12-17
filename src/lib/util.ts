import type { DB, Product, Availability, RequestStatus } from './types';
declare global { var __ALX_IMG: Record<string, string> | undefined }
/** Résout un nom de fichier de la médiathèque vers une URL (ou une donnée intégrée dans la démo autonome). */
export const asset = (src: string) => !src ? '' : /^(data:|blob:|https?:)/.test(src) ? src : globalThis.__ALX_IMG?.[src] ?? `/img/${src}`;
export const norm = (s: string) => s.replace(/œ/gi, 'oe').replace(/æ/gi, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').toLowerCase();
export const slugify = (s: string) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const dt = (m: number) => `${(m / 1000).toLocaleString('fr-FR', { minimumFractionDigits: m % 1000 ? 3 : 0, maximumFractionDigits: 3 })} DT`;
export const priceOf = (p: Product, db: DB) => p.price_millimes == null || !db.site_settings[0].show_prices ? 'Prix sur demande' : dt(p.price_millimes);
export const AVAIL: Record<Availability, string> = { boutique: 'Annoncé en boutique', commande: 'Sur commande', saison: 'De saison', passee: 'Édition passée' };
export const OCC: Record<string, string> = { cadeau: 'Cadeau', entreprise: 'Entreprise', noel: 'Noël', 'saint-valentin': 'Saint-Valentin', ramadan: 'Ramadan', paques: 'Pâques', 'fete-des-meres': 'Fête des Mères', mariage: 'Mariage', halloween: 'Halloween' };
export const STATUS: Record<RequestStatus, string> = { nouveau: 'Nouveau', en_cours: 'En cours', contacte: 'Contacté', devis_envoye: 'Devis envoyé', accepte: 'Accepté', traite: 'Traité', archive: 'Archivé' };
export const frDate = (s: string) => !s ? '' : new Date(s).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
export const published = (db: DB) => db.products.filter(p => p.publication === 'publie').sort((a, b) => a.position - b.position);
export const byPos = <T extends { position: number }>(a: T[]) => [...a].sort((x, y) => x.position - y.position);
export const isCut = (src: string) => /^b-.*-(paire|piece)\./.test(src);
export const today = () => new Date().toISOString().slice(0, 10);
/** Une collection n'est visible que si elle est publiée et dans sa fenêtre de dates. */
export const liveCollections = (db: DB) => byPos(db.collections).filter(c => c.visible && (!c.starts_at || c.starts_at <= today()) && (!c.ends_at || c.ends_at >= today()));
export const download = (name: string, text: string, type = 'text/plain') => {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
/** Cellule CSV : guillemets, et neutralisation des formules (=, +, -, @). */
export const csvCell = (v: unknown) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
export const parseCSV = (t: string) => {
  const sep = (t.split('\n')[0].match(/;/g)?.length ?? 0) > (t.split('\n')[0].match(/,/g)?.length ?? 0) ? ';' : ',';
  const rows: string[][] = [[]]; let cur = '', q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === sep) { rows.at(-1)!.push(cur); cur = ''; }
    else if (c === '\n') { rows.at(-1)!.push(cur.replace(/\r$/, '')); cur = ''; rows.push([]); } else cur += c; }
  rows.at(-1)!.push(cur.replace(/\r$/, '')); const [h, ...b] = rows.filter(r => r.some(x => x.trim()));
  return (b ?? []).map(r => Object.fromEntries((h ?? []).map((k, i) => [k.trim().replace(/^\uFEFF/, ''), (r[i] ?? '').trim()])));
};
