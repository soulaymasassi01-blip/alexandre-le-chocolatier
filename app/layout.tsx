import './globals.css'; import type { Metadata } from 'next'; import { NOINDEX, SITE_URL } from '../src/lib/env';
export const metadata: Metadata = { metadataBase: new URL(SITE_URL), robots: !NOINDEX ? undefined : { index: false, follow: false }, icons: '/img/cabosse.png' };
export default function Root({ children }: { children: React.ReactNode }) { return <html lang="fr"><body>{children}</body></html>; }
