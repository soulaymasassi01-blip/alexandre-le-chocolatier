'use client';
import { useState } from 'react';
import { useDB } from '../lib/store'; import { A } from '../lib/router'; import { Card, Pic, Rail, Cartouche } from './ui';
import { asset, byPos, dt, liveCollections, published } from '../lib/util'; import type { HomeSection, DB } from '../lib/types';

const Cta = ({ s, cls = 'btn' }: { s: HomeSection; cls?: string }) => s.cta_label ? <A to={s.cta_href} className={cls}>{s.cta_label}</A> : null;

export default function Home() {
  const db = useDB(); const set = db.site_settings[0];
  return <>{byPos(db.homepage_sections).filter(s => s.visible).map(s => {
    if (s.id === 'sur_mesure' && !set.enable_events) return null; if (s.id === 'entreprises' && !set.enable_b2b) return null;
    const C = MAP[s.id]; return C ? <C key={s.id} s={s} db={db} /> : null;
  })}</>;
}
type SP = { s: HomeSection; db: DB };
const Hero = ({ s }: SP) => <section className="hero">
  <picture>{s.image === 'hero.webp' && <source media="(max-width: 820px)" srcSet={asset('hero-mobile.webp')} />}<img src={asset(s.image)} alt="Calendrier de l'Avent de la maison, kraft, ivoire et bordeaux, près d'une couronne de feuilles séchées" fetchPriority="high" /></picture>
  <div className="hero-txt"><h1>{s.title}</h1><p>{s.text}</p><div className="row"><Cta s={s} /><A to="/creations?categorie=coffrets" className="link">Explorer nos coffrets</A></div></div>
</section>;
const Familles = ({ s, db }: SP) => <section className="fam wrap"><h2>{s.title}</h2><div className="fam-row">{byPos(db.categories).filter(c => c.visible && !c.parent_id).slice(0, 6).map(c => <A key={c.id} to={`/creations?categorie=${c.slug}`}><span className="dome"><Pic src={c.image} alt="" /></span><b>{c.name}</b></A>)}</div></section>;
function Selection({ s, db }: SP) {
  const all = published(db); const cols = liveCollections(db).filter(c => all.some(p => p.collection_ids.includes(c.id))).slice(0, 5);
  const [t, setT] = useState(cols[0]?.id); const cur = cols.find(c => c.id === t) ?? cols[0]; if (!cur) return null;
  const list = all.filter(p => p.collection_ids.includes(cur.id)).sort((a, b) => +b.featured - +a.featured).slice(0, 10);
  return <section className="sel"><div className="wrap sel-head"><h2>{s.title}</h2><div className="tabs" role="tablist" aria-label="Collections">{cols.map(c => <button key={c.id} role="tab" aria-selected={c.id === cur.id} onClick={() => setT(c.id)}>{c.name}</button>)}</div></div>
    <Rail label={`Créations, ${cur.name}`} key={cur.id}>{list.map(p => <Card key={p.id} p={p} />)}</Rail><div className="wrap center"><Cta s={s} cls="btn line" /></div></section>;
}
export function Signature({ s, db }: SP) {
  const fl = byPos(db.flavors).filter(f => f.available); const [id, setId] = useState('pistache'); const f = fl.find(x => x.id === id) ?? fl[0]; if (!f) return null;
  const g = (['noir', 'lait', 'blanc'] as const).map(c => [c === 'lait' ? 'Chocolat au lait' : `Chocolat ${c}`, fl.filter(x => x.chocolate === c)] as const);
  return <section className="sig" style={{ background: f.color }}><div className="wrap sig-in">
    <div className="sig-stage"><div className="sig-pair" key={f.id}><Pic src={f.image + '-paire.webp'} alt={`Bonbon ${f.name}, entier et coupé`} eager /></div><p aria-live="polite">{f.note}</p></div>
    <div className="sig-list"><h2>{s.title}</h2><p>{s.text}</p><div className="sig-groups">{g.map(([l, xs]) => <div key={l}><h3>{l}</h3>{xs.map(x => <button key={x.id} aria-pressed={x.id === f.id} onMouseEnter={() => setId(x.id)} onFocus={() => setId(x.id)} onClick={() => setId(x.id)}>{x.name}</button>)}</div>)}</div>{db.site_settings[0].enable_configurator && <Cta s={s} />}</div>
  </div></section>;
}
const Univers = ({ s }: SP) => <section className="uni"><Pic src={s.image} alt="Étagères de la boutique : coffrets blancs, tablettes et sachets kraft" /><Cartouche label="Alexandre"><h2>{s.title}</h2><p>{s.text}</p><Cta s={s} cls="link" /></Cartouche></section>;
const Offrir = ({ s, db }: SP) => <section className="off"><div className="wrap off-head"><h2>{s.title}</h2><p>{s.text}</p></div>
  <div className="off-row">{byPos(db.gift_boxes).filter(b => b.available).map(b => <A key={b.id} to={`/creations/${b.id}-pieces`} style={{ flexGrow: 5 + b.capacity * .42 }}><Pic src={b.image} alt={`Coffret ${b.name}`} /><span><b>{b.name}</b>{b.price_millimes != null && db.site_settings[0].show_prices ? dt(b.price_millimes) : 'Prix sur demande'}</span></A>)}</div><div className="wrap center"><Cta s={s} cls="btn line" /></div></section>;
const Matiere = ({ s }: SP) => <section className="mat"><div className="mat-grid">
  <A to="/creations/sardines-au-chocolat" className="m1"><Pic src="sardines-lait.webp" alt="Sardines en chocolat au lait dans leur boîte" /></A><div className="m2"><h2>{s.title}</h2><p>{s.text}</p><Cta s={s} cls="btn light" /></div>
  <A to="/creations/coffret-dix-huit-coeurs" className="m3"><Pic src="coeur-main.webp" alt="Cœur rouge à facettes tenu entre deux doigts" /></A><A to="/creations/tablette-sapin" className="m4"><Pic src="tablette-sapin.webp" alt="Tablette de chocolat noir au sapin de bulles" /></A><A to="/creations/pina-colada" className="m5"><Pic src="pina-colada.webp" alt="Bonbons bleus et jaunes dans une noix de coco" /></A></div></section>;
export const STEPS = [['atelier-aerographe.webp', 'Colorer', "Le moule reçoit d'abord sa couleur, à l'aérographe. C'est elle qui brillera sur la coque."], ['atelier-pochage.webp', 'Garnir', 'Ganaches et pralinés sont pochés un à un dans les empreintes.'], ['atelier-demoulage.webp', 'Démouler', "Refroidies, les pièces quittent le moule, prêtes à rejoindre leur coffret."]] as const;
export const Steps = () => <ol className="steps">{STEPS.map(([i, t, d]) => <li key={t}><Pic src={i} /><h3>{t}</h3><p>{d}</p></li>)}</ol>;
const Savoir = ({ s }: SP) => <section className="sav"><div className="wrap"><div className="sav-head"><h2>{s.title}</h2><Cta s={s} cls="link" /></div><Steps /></div></section>;
const Buffet = ({ s }: SP) => <section className="buf"><Pic src={s.image} alt="Buffet de chocolats et de fleurs blanches dressé dans un jardin" /><div className="buf-txt"><h2>{s.title}</h2><p>{s.text}</p><Cta s={s} /></div></section>;
const Ent = ({ s }: SP) => <section className="ent"><div className="ent-txt"><h2>{s.title}</h2><p>{s.text}</p><Cta s={s} cls="btn light" /></div><Pic src={s.image} alt="Un coffret blanc passe d'une main à l'autre au-dessus d'un bureau" /></section>;
const Collab = ({ s }: SP) => <section className="colb wrap"><Pic src={s.image} alt="Tablette bleu nuit gaufrée d'une calligraphie" className="c1" /><div><h2>{s.title}</h2><p>{s.text}</p><Cta s={s} cls="link" /></div><Pic src="inkman-livre.webp" alt="Coffret livre Inkman et Alexandre, ruban de satin" className="c2" /></section>;
const Insta = ({ s, db }: SP) => <section className="ins wrap"><div className="sel-head"><h2>{s.title}</h2><Cta s={s} cls="link" /></div><div className="ins-grid">{byPos(db.instagram_posts).filter(p => p.on_home && p.validated).slice(0, 8).map(p => <A key={p.id} to={p.url} aria-label={`${p.caption}, voir la publication sur Instagram`}><Pic src={p.image} alt="" /><span>{p.caption}</span></A>)}</div></section>;
export function Boutique({ s, db }: SP) {
  const x = db.site_settings[0];
  return <section className="bou"><div className="wrap"><Cartouche label="La boutique"><h2>{s.title}</h2><p>{s.text}</p>
    <dl><div><dt>Adresse</dt><dd>{x.address}{!x.address_verified && <em> Numéro de rue à confirmer.</em>}</dd></div><div><dt>Téléphone</dt><dd>{x.phones.slice(0, 2).map(p => <A key={p} to={`tel:${p.replace(/\s/g, '')}`}>{p}</A>)}</dd></div><div><dt>Horaires</dt><dd>{x.hours || 'Appelez avant de passer : les horaires ne sont pas encore renseignés.'}</dd></div></dl>
    <div className="row"><A className="btn" to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.brand + ' ' + x.address)}`}>Obtenir l'itinéraire</A><Cta s={s} cls="link" /></div></Cartouche></div></section>;
}
const MAP: Record<string, (p: SP) => React.ReactNode> = { hero: Hero, familles: Familles, selection: Selection, signature: Signature, univers: Univers, offrir: Offrir, matiere: Matiere, savoir_faire: Savoir, sur_mesure: Buffet, entreprises: Ent, collaborations: Collab, instagram: Insta, boutique: Boutique };
