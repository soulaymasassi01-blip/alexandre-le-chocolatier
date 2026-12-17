'use client';
import { useRoute } from '../lib/router'; import Layout from './Layout'; import Home from './Home'; import { Catalogue, NotFound, ProductPage } from './Catalogue'; import Configurator from './Configurator';
import { CollectionPage, Collections, Contact, Entreprises, Legal, Offrir, SurMesure, Univers } from './Pages';
export default function App() {
  const { path } = useRoute(); const [, a, b] = path.split('/');
  const page = !a ? <Home /> : a === 'creations' ? (b ? <ProductPage slug={b} key={b} /> : <Catalogue />) : a === 'collections' ? (b ? <CollectionPage slug={b} /> : <Collections />) : b ? <NotFound /> : ({ offrir: <Offrir />, coffret: <Configurator />, univers: <Univers />, entreprises: <Entreprises />, 'sur-mesure': <SurMesure />, contact: <Contact />, 'mentions-legales': <Legal k="legal" />, confidentialite: <Legal k="privacy" /> } as Record<string, React.ReactNode>)[a] ?? <NotFound />;
  return <Layout>{page}</Layout>;
}
