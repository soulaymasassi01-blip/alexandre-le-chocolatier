export const SUPA_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''; export const SUPA_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
/** Sans Supabase, l'application tourne en démonstration : données locales, jamais indexée. */
export const LIVE = !!(SUPA_URL && SUPA_KEY); export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

/** NOINDEX=1 : site en ligne mais fermé aux moteurs de recherche (droits des visuels en attente). */
export const NOINDEX = !LIVE || process.env.NEXT_PUBLIC_NOINDEX === '1';
