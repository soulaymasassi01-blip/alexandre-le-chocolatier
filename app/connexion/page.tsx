import Login from './Login'; export const metadata = { title: 'Connexion', robots: { index: false, follow: false } };
export default async function Page({ searchParams }: { searchParams: Promise<{ etape?: string; code?: string }> }) { const q = await searchParams; return <Login reset={q.etape === 'nouveau'} code={q.code ?? ''} />; }
