import 'server-only';
import { cookies } from 'next/headers'; import { createServerClient } from '@supabase/ssr'; import { createClient } from '@supabase/supabase-js';
import { LIVE, SUPA_KEY, SUPA_URL } from './env'; import { seed } from '../data/seed'; import type { DB, Product } from './types';
export async function client() { const jar = await cookies(); return createServerClient(SUPA_URL, SUPA_KEY, { cookies: { getAll: () => jar.getAll(), setAll: l => { try { l.forEach(({ name, value, options }) => jar.set(name, value, options)); } catch { /* composant serveur : le middleware rafraîchit la session */ } } } }); }
const anon = () => createClient(SUPA_URL, SUPA_KEY, { auth: { persistSession: false } });
export async function me() { const c = await client(); const { data } = await c.auth.getUser(); if (!data.user) return null; const { data: p } = await c.from('profiles').select('full_name, role_id').eq('id', data.user.id).maybeSingle(); return p ? { id: data.user.id, email: data.user.email ?? '', role: p.role_id as 'admin' | 'editor' } : null; }
const EMPTY: DB = { products: [], categories: [], collections: [], flavors: [], gift_boxes: [], customization_options: [], media: [], instagram_posts: [], homepage_sections: [], requests: [], audit_logs: [], site_settings: [] };
const clean = (r: Record<string, unknown>) => Object.fromEntries(Object.entries(r).filter(([k]) => !['created_at', 'product_categories', 'product_collections', 'product_images', 'product_variants'].includes(k)).map(([k, v]) => [k, v ?? (/_(at|date)$/.test(k) ? '' : v)]));
/** Charge les contenus. Le visiteur (clé anonyme) ne reçoit que ce que les règles RLS laissent passer. */
export async function loadDB(admin = false): Promise<DB> {
  if (!LIVE) return seed; const c = admin ? await client() : anon();
  const tables = ['categories', 'collections', 'flavors', 'gift_boxes', 'customization_options', 'media', 'instagram_posts', 'homepage_sections', 'site_settings', ...(admin ? ['requests', 'audit_logs'] : [])] as const;
  const [p, ...o] = await Promise.all([c.from('products').select((admin ? '*' : 'id,slug,name,description,occasions,price_millimes,price_status,unit,weight,format,pieces,flavor,availability,customizable,verification,publication,featured,position,source_url,source_date,updated_at') + ', product_categories(category_id), product_collections(collection_id), product_images(media_id, position), product_variants(name, price_millimes, position)' as '*').order('position'), ...tables.map(t => c.from(t).select('*').limit(t === 'audit_logs' ? 300 : 5000))]);
  for (const r of [p, ...o]) if (r.error) throw new Error(r.error.message);
  const by = (a: { position: number }, b: { position: number }) => a.position - b.position; const db = { ...EMPTY };
  db.products = (p.data as any[]).map(x => ({ internal_note: '', ...clean(x), category_ids: x.product_categories.map((y: { category_id: string }) => y.category_id), collection_ids: x.product_collections.map((y: { collection_id: string }) => y.collection_id), images: x.product_images.sort(by).map((y: { media_id: string }) => y.media_id), variants: x.product_variants.sort(by).map((v: { name: string; price_millimes: number | null }) => ({ name: v.name, price_millimes: v.price_millimes })) }) as unknown as Product);
  tables.forEach((t, i) => { (db as unknown as Record<string, unknown>)[t] = o[i].data!.map(r => t === 'requests' ? { ...clean(r), created_at: r.created_at } : clean(r)); }); db.audit_logs.sort((a, b) => b.at.localeCompare(a.at)); if (!db.site_settings.length) db.site_settings = seed.site_settings; return db;
}
