'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useDB, useStore } from '../lib/store'; import { A, useRoute } from '../lib/router'; import { Card, Crumbs, Dialog, Icon, Pic, availText } from './ui';
import { asset, AVAIL, byPos, dt, frDate, isCut, liveCollections, norm, OCC, priceOf, published } from '../lib/util'; import type { Product, Variant } from '../lib/types';

const KEYS = ['q', 'categorie', 'collection', 'occasion', 'disponibilite', 'prix'] as const;
const PRICES: [string, string, number, number][] = [['0-10', "Jusqu'à 10 DT", 0, 10000], ['10-30', 'De 10 à 30 DT', 10000, 30000], ['30-60', 'De 30 à 60 DT', 30000, 60000], ['60', 'Plus de 60 DT', 60000, 1e9], ['demande', 'Prix sur demande', -1, -1]];
export function Catalogue() {
  const db = useDB(); const r = useRoute(); const [open, setOpen] = useState(false); const [n, setN] = useState(16); const more = useRef<HTMLDivElement>(null);
  const g = (k: string) => r.query.get(k) ?? ''; const sig = r.query.toString();
  const set = (k: string, v: string) => { const q = new URLSearchParams(r.query); v && q.get(k) !== v ? q.set(k, v) : q.delete(k); r.go(`/creations${q.size ? '?' + q : ''}`, true); };
  const all = published(db); const cats = byPos(db.categories).filter(c => c.visible); const cols = liveCollections(db);
  const list = useMemo(() => {
    const q = norm(g('q')); const cat = cats.find(c => c.slug === g('categorie')); const ids = cat ? [cat.id, ...cats.filter(c => c.parent_id === cat.id).map(c => c.id)] : null; const col = cols.find(c => c.slug === g('collection')); const pr = PRICES.find(p => p[0] === g('prix'));
    const L = all.filter(p => (!q || norm([p.name, p.flavor, p.description].join(' ')).includes(q)) && (!ids || p.category_ids.some(c => ids.includes(c))) && (!col || p.collection_ids.includes(col.id)) && (!g('occasion') || p.occasions.includes(g('occasion'))) && (!g('disponibilite') || p.availability === g('disponibilite')) && (!pr || (pr[2] < 0 ? p.price_millimes == null : p.price_millimes != null && p.price_millimes >= pr[2] && p.price_millimes < pr[3])));
    const P = (p: Product) => p.price_millimes ?? Infinity; const t = g('tri');
    return t === 'nom' ? L.sort((a, b) => a.name.localeCompare(b.name, 'fr')) : t === 'prix' ? L.sort((a, b) => P(a) - P(b)) : t === 'prix-desc' ? L.sort((a, b) => (b.price_millimes ?? -1) - (a.price_millimes ?? -1)) : t === 'nouveaute' ? L.sort((a, b) => b.source_date.localeCompare(a.source_date)) : L.sort((a, b) => +(a.availability === 'passee') - +(b.availability === 'passee'));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig, db]);
  useEffect(() => setN(16), [sig]);
  useEffect(() => { const el = more.current; if (!el) return; const o = new IntersectionObserver(e => e[0].isIntersecting && setN(x => x + 12), { rootMargin: '400px' }); o.observe(el); return () => o.disconnect(); }, [n, list.length]);
  const active = KEYS.filter(k => g(k)); const cat = cats.find(c => c.slug === g('categorie')); const col = cols.find(c => c.slug === g('collection'));
  const Facet = ({ k, label, opts }: { k: string; label: string; opts: [string, string][] }) => <fieldset className="facet"><legend>{label}</legend>{opts.map(([v, l]) => <button key={v} aria-pressed={g(k) === v} onClick={() => set(k, v)}>{l}</button>)}</fieldset>;
  const has = (f: (p: Product) => boolean) => all.some(f);
  const facets = <>
    <Facet k="collection" label="Collection" opts={cols.filter(c => has(p => p.collection_ids.includes(c.id))).map(c => [c.slug, c.name])} />
    <Facet k="occasion" label="Occasion" opts={Object.entries(OCC).filter(([o]) => has(p => p.occasions.includes(o)))} />
    <Facet k="prix" label="Prix" opts={PRICES.map(p => [p[0], p[1]])} />
    <Facet k="disponibilite" label="Disponibilité" opts={Object.entries(AVAIL).filter(([a]) => has(p => p.availability === a))} />
  </>;
  return <><Crumbs items={cat || col ? [['Nos créations', '/creations'], [cat?.name ?? col!.name]] : [['Nos créations']]} />
    <div className="wrap cat"><header className="cat-head"><h1>{g('q') ? `« ${g('q')} »` : cat?.name ?? col?.name ?? 'Nos créations'}</h1><p>{cat?.description ?? col?.intro ?? "Tout ce que la maison a façonné ces derniers mois, y compris les éditions que l'on espère revoir."}</p></header>
      <div className="cat-cats" role="group" aria-label="Catégories"><button aria-pressed={!cat} onClick={() => cat && set('categorie', cat.slug)}>Tout</button>{cats.filter(c => !c.parent_id).map(c => <button key={c.id} aria-pressed={cat?.id === c.id} onClick={() => set('categorie', c.slug)}>{c.name}</button>)}</div>
      <div className="cat-bar"><button className="btn line small only-m2" onClick={() => setOpen(true)}>Filtrer{active.length > 0 && ` (${active.length})`}</button><p aria-live="polite">{list.length} création{list.length > 1 ? 's' : ''}</p>{active.length > 0 && <button className="link" onClick={() => r.go('/creations', true)}>Réinitialiser les filtres</button>}
        <label className="sort">Trier par<select value={g('tri')} onChange={e => { const q = new URLSearchParams(r.query); e.target.value ? q.set('tri', e.target.value) : q.delete('tri'); r.go(`/creations?${q}`, true); }}><option value="">Sélection de la maison</option><option value="nouveaute">Nouveauté</option><option value="nom">Nom, de A à Z</option><option value="prix">Prix croissant</option><option value="prix-desc">Prix décroissant</option></select></label></div>
      <div className="cat-body"><aside aria-label="Filtres">{facets}</aside>
        {list.length ? <div className="grid">{list.slice(0, n).map(p => <Card key={p.id} p={p} />)}{n < list.length && <div ref={more} className="more"><button className="btn line" onClick={() => setN(n + 12)}>Afficher la suite</button></div>}</div>
          : <div className="empty"><h2>Rien ne correspond à ces critères</h2><p>Retirez un filtre, ou décrivez-nous ce que vous cherchez : la maison travaille aussi sur mesure.</p><div className="row"><button className="btn" onClick={() => r.go('/creations', true)}>Réinitialiser les filtres</button><A to="/contact" className="link">Nous écrire</A></div></div>}</div></div>
    <Dialog open={open} onClose={() => setOpen(false)} title="Filtrer">{facets}<button className="btn full" onClick={() => setOpen(false)}>Voir {list.length} création{list.length > 1 ? 's' : ''}</button></Dialog></>;
}

export function ProductPage({ slug }: { slug: string }) {
  const { db, demo, toast } = useStore(); const r = useRoute(); const preview = r.query.get('apercu') === '1';
  const p = db.products.find(x => x.slug === slug && (x.publication === 'publie' || preview));
  const [i, setI] = useState(0); const [v, setV] = useState<Variant | null>(null); const [zoom, setZoom] = useState(false); const [wa, setWa] = useState(false); const rail = useRef<HTMLDivElement>(null);
  useEffect(() => { setI(0); setV(null); }, [slug]);
  if (!p) return <NotFound />;
  const s = db.site_settings[0]; const cat = db.categories.find(c => p.category_ids.includes(c.id)); const cols = liveCollections(db).filter(c => p.collection_ids.includes(c.id));
  const price = v?.price_millimes != null && s.show_prices ? dt(v.price_millimes) : priceOf(p, db);
  const rel = published(db).filter(x => x.id !== p.id).map(x => [x, x.category_ids.filter(c => p.category_ids.includes(c)).length + 2 * x.collection_ids.filter(c => p.collection_ids.includes(c)).length - (x.availability === 'passee' ? 1 : 0)] as const).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
  const link = typeof location === 'undefined' ? '' : location.href; const msg = `Bonjour, je souhaite me renseigner sur « ${p.name} »${v ? `, ${v.name}` : ''}. ${link}`;
  const share = async () => { try { if (navigator.share) await navigator.share({ title: p.name, url: link }); else { await navigator.clipboard.writeText(link); toast('Lien copié'); } } catch { /* partage annulé */ } };
  const go = (n: number) => { setI(n); const x = rail.current; if (x) x.scrollTo({ left: n * x.clientWidth, behavior: 'smooth' }); };
  const color = db.flavors.find(f => p.images[0]?.startsWith(f.image + '-'))?.color;
  return <>{preview && p.publication !== 'publie' && <p className="preview">Aperçu d'un brouillon, invisible pour les visiteurs.</p>}
    <Crumbs items={[['Nos créations', '/creations'], ...(cat ? [[cat.name, `/creations?categorie=${cat.slug}`] as [string, string]] : []), [p.name]]} />
    <article className="wrap prod"><div className="gal">
      <div className="gal-main" ref={rail} onScroll={e => { const x = e.currentTarget; const k = Math.round(x.scrollLeft / x.clientWidth); if (k !== i) setI(k); }}>{p.images.map((m, k) => <button key={m} className={isCut(m) ? 'cut' : ''} style={isCut(m) ? { background: color } : undefined} onClick={() => { setI(k); setZoom(true); }} aria-label={`Agrandir la photo ${k + 1}`}><Pic src={m} alt={`${p.name}, photo ${k + 1}`} eager={k === 0} /></button>)}{!p.images.length && <div className="nopic">Photo à venir</div>}</div>
      {p.images.length > 1 && <div className="gal-th">{p.images.map((m, k) => <button key={m} aria-pressed={k === i} onClick={() => go(k)} aria-label={`Photo ${k + 1}`}><Pic src={m} alt="" /></button>)}</div>}</div>
      <div className="info"><h1>{p.name}</h1><p className="price">{price}{p.unit && p.price_millimes != null && <small> {p.unit}</small>}</p>{p.price_millimes != null && p.price_status !== 'confirme' && <p className="hint">Prix indicatif, à confirmer par la maison.</p>}
        <p className="desc">{p.description}</p>
        {p.variants.length > 0 && <fieldset className="chips"><legend>{p.variants[0].price_millimes != null ? 'Choisir' : 'Saveurs'}</legend>{p.variants.map(x => <button key={x.name} aria-pressed={v?.name === x.name} onClick={() => setV(v?.name === x.name ? null : x)}>{x.name}</button>)}</fieldset>}
        <dl className="spec">{([['Saveur', p.flavor], ['Format', p.format], ['Pièces', p.pieces], ['Poids', p.weight]] as const).filter(x => x[1]).map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}
          {cols.length > 0 && <div><dt>Collection</dt><dd>{cols.map((c, k) => <span key={c.id}>{k > 0 && ', '}<A to={`/collections/${c.slug}`}>{c.name}</A></span>)}</dd></div>}
          <div><dt>Disponibilité</dt><dd>{availText(p)}{p.source_date && `, publication du ${frDate(p.source_date)}`}</dd></div></dl>
        <div className="acts"><A to={`/contact?objet=${encodeURIComponent(p.name + (v ? `, ${v.name}` : ''))}`} className="btn full">Se renseigner sur cette création</A>{p.customizable && <A to={`/entreprises?objet=${encodeURIComponent(p.name)}#devis`} className="btn line full">Demander un devis</A>}
          <div className="row">{s.whatsapp && <button className="link" onClick={() => demo ? setWa(true) : window.open(`https://wa.me/${s.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')}>Écrire sur WhatsApp</button>}<button className="link" onClick={share}>Partager</button></div></div>
        <p className="hint">Allergies ou régime particulier : demandez la composition à la boutique avant d'acheter.</p></div></article>
    {rel.length > 0 && <section className="wrap rel"><h2>Dans le même esprit</h2><div className="grid four">{rel.map(x => <Card key={x.id} p={x} />)}</div></section>}
    <Dialog open={zoom} onClose={() => setZoom(false)} title={p.name} wide><div className="zoom" style={p.images[i] && isCut(p.images[i]) ? { background: color } : undefined}><img src={asset(p.images[i] ?? '')} alt={p.name} /></div>{p.images.length > 1 && <div className="row center"><button className="round" aria-label="Photo précédente" onClick={() => setI((i + p.images.length - 1) % p.images.length)}><Icon n="left" /></button><span>{i + 1} sur {p.images.length}</span><button className="round" aria-label="Photo suivante" onClick={() => setI((i + 1) % p.images.length)}><Icon n="right" /></button></div>}</Dialog>
    <Dialog open={wa} onClose={() => setWa(false)} title="Message WhatsApp"><p>Sur le site définitif, ce bouton ouvrira WhatsApp avec ce message déjà écrit, adressé au {s.whatsapp}. La démonstration n'envoie rien.</p><blockquote className="wa">{msg}</blockquote></Dialog></>;
}
export const NotFound = () => <div className="wrap nf"><h1>Cette page a fondu</h1><p>L'adresse a changé, ou la création n'est plus présentée.</p><div className="row"><A to="/creations" className="btn">Voir nos créations</A><A to="/" className="link">Revenir à l'accueil</A></div></div>;
