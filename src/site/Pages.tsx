'use client';
import { useState } from 'react';
import { useDB, useStore } from '../lib/store'; import { A, useRoute } from '../lib/router'; import { Card, Cartouche, Crumbs, Pic } from './ui'; import { Boutique, Steps } from './Home'; import { NotFound } from './Catalogue';
import { DemoNote, Field, FICTIF, Sent, useForm, useSend } from './forms'; import { byPos, dt, liveCollections, published } from '../lib/util'; import type { Request } from '../lib/types';

const KIND = { permanente: 'Collection permanente', saisonniere: 'Collection de saison', collaboration: 'Collaboration', edition_limitee: 'Édition limitée' };
export function Collections() {
  const db = useDB(); return <><Crumbs items={[['Collections']]} /><div className="wrap colls"><h1>Les collections</h1><div className="colls-g">{liveCollections(db).map(c => <A key={c.id} to={`/collections/${c.slug}`}><Pic src={c.image} alt="" /><h2>{c.name}</h2><p>{c.season}</p></A>)}</div></div></>;
}
export function CollectionPage({ slug }: { slug: string }) {
  const db = useDB(); const c = liveCollections(db).find(x => x.slug === slug); if (!c) return <NotFound />;
  const ps = published(db).filter(p => p.collection_ids.includes(c.id)); const first = ps.slice(0, 24);
  return <><Crumbs items={[['Collections', '/collections'], [c.name]]} /><article><header className="coll-h wrap"><div><p className="kind">{KIND[c.kind]}, {c.season.toLowerCase()}</p><h1>{c.name}</h1><p className="lead">{c.intro}</p><p>{c.body}</p>{c.source_url.includes('instagram') && <A to={c.source_url} className="link">Voir la publication d'origine</A>}</div><Pic src={c.image} alt={`Collection ${c.name}`} eager /></header>
    {c.gallery.length > 0 && <div className={`coll-g n${Math.min(3, c.gallery.length)}`}>{c.gallery.slice(0, 3).map(g => <Pic key={g} src={g} />)}</div>}
    <section className="wrap rel"><h2>Les créations</h2><div className="grid four">{first.map(p => <Card key={p.id} p={p} />)}</div></section></article></>;
}
export function Offrir() {
  const db = useDB(); const s = db.site_settings[0]; const gifts = published(db).filter(p => p.category_ids.includes('coffrets') && p.availability !== 'passee' && !/^coffret-\d+-pieces$/.test(p.id));
  return <><Crumbs items={[["L'art d'offrir"]]} /><section className="split"><Pic src="coffret-tulipe.webp" alt="Dix tulipes de chocolat dans un coffret blanc" eager /><div><h1>Offrir du chocolat, c'est choisir une boîte et quelqu'un</h1><p>La maison garnit, noue et écrit la carte. Vous pouvez aussi tout décider, bonbon par bonbon.</p>{s.enable_configurator && <A to="/coffret" className="btn">Composer un coffret</A>}</div></section>
    <section className="wrap boxes"><h2>L'écrin blanc, en cinq formats</h2><div className="boxes-l">{byPos(db.gift_boxes).filter(b => b.available).map(b => <A key={b.id} to={`/creations/${b.id}-pieces`}><Pic src={b.image} alt="" /><b>{b.name}</b><span>{b.tagline}</span><em>{b.price_millimes != null && s.show_prices ? dt(b.price_millimes) : 'Prix sur demande'}</em></A>)}</div></section>
    <section className="wrap rel"><h2>Ceux qui sortent de l'ordinaire</h2><div className="grid four">{gifts.map(p => <Card key={p.id} p={p} />)}</div></section></>;
}
export function Univers() {
  const db = useDB(); const collabs = liveCollections(db).filter(c => c.kind === 'collaboration');
  return <><Crumbs items={[["L'univers Alexandre"]]} /><section className="split rev"><Pic src="boutique.webp" alt="Étagères de la boutique" eager /><div><h1>Une maison née d'un prénom</h1><p>Ghada Hammami a quitté son métier après la naissance de son fils, pour se former au chocolat. Elle a donné son prénom à la maison. C'est toujours lui, dit-on ici, qui a le dernier mot sur les recettes.</p><p>La boutique des Berges du Lac a soufflé sa première bougie en septembre 2025.</p></div></section>
    <section className="wrap vals"><Cartouche label="Ce à quoi la maison tient"><ul><li><h2>La table d'abord</h2><p>Une recette doit plaire en famille avant de partir en vitrine.</p></li><li><h2>Prendre le temps</h2><p>Un chocolat se mange lentement. Il se fabrique de la même façon.</p></li><li><h2>Des ingrédients lisibles</h2><p>Selon la maison : ingrédients naturels, sans huile de palme, sans conservateurs ni arômes artificiels.</p></li></ul></Cartouche></section>
    <section className="sav"><div className="wrap"><div className="sav-head"><h2>De la couleur à la coque</h2></div><Steps /></div></section>
    <section className="wrap colls"><h2>Ils ont travaillé avec la maison</h2><div className="colls-g two">{collabs.map(c => <A key={c.id} to={`/collections/${c.slug}`}><Pic src={c.image} alt="" /><h3>{c.name}</h3><p>{c.intro}</p></A>)}</div></section></>;
}
function QuoteForm({ kind, b2b }: { kind: Request['kind']; b2b?: boolean }) {
  const r = useRoute(); const obj = r.query.get('objet') ?? ''; const init = { nom: '', email: '', telephone: '', entreprise: '', fonction: '', prestation: '', quantite: '', budget: '', date: '', lieu: '', message: obj ? `Au sujet de : ${obj}` : '' };
  const f = useForm(init, b2b ? ['entreprise', 'nom', 'email', 'prestation'] : kind === 'evenement' ? ['nom', 'email', 'prestation'] : ['nom', 'email', 'message']); const { state, setState, send } = useSend(); const { demo } = useStore(); const [file, setFile] = useState(''); const [ferr, setFerr] = useState('');
  if (state === 'ok') return <Sent again={() => { setState('idle'); f.fill(init); }} />;
  const L: Record<string, string> = { fonction: 'Fonction', prestation: 'Prestation', quantite: kind === 'evenement' ? 'Invités' : 'Quantité', budget: 'Budget', date: 'Date souhaitée', lieu: 'Lieu' };
  return <form noValidate id="devis" onSubmit={e => { e.preventDefault(); if (f.valid()) void send({ kind, subject: obj || f.v.prestation || 'Message', details: { ...Object.fromEntries(Object.entries(L).filter(([k]) => f.v[k]).map(([k, l]) => [l, f.v[k]])), ...(file ? { 'Pièce jointe': file } : {}) } }, f.v); }}>
    <DemoNote onFill={() => f.fill({ ...FICTIF, ...(b2b ? { entreprise: 'Société Exemple (fictif)', prestation: "Coffrets d'entreprise", quantite: '80' } : kind === 'evenement' ? { prestation: 'Mariage', quantite: '150' } : { message: f.v.message || 'Message de démonstration.' }) })} />
    <div className="form">{b2b && <><Field f={f} k="entreprise" label="Entreprise" req /><Field f={f} k="fonction" label="Votre fonction" /></>}<Field f={f} k="nom" label="Nom et prénom" req /><Field f={f} k="email" label="E-mail" type="email" req /><Field f={f} k="telephone" label="Téléphone" type="tel" />
      {b2b && <><Field f={f} k="prestation" label="Votre besoin" req opts={["Coffrets d'entreprise", 'Cadeaux clients', 'Cadeaux collaborateurs', 'Saveur ou forme exclusive', 'Événement professionnel']} /><Field f={f} k="quantite" label="Quantité estimée" type="number" /><Field f={f} k="budget" label="Budget" opts={['Moins de 1 000 DT', 'De 1 000 à 5 000 DT', 'De 5 000 à 15 000 DT', 'Plus de 15 000 DT', 'À définir ensemble']} /><Field f={f} k="date" label="Date souhaitée" type="date" /></>}
      {kind === 'evenement' && <><Field f={f} k="prestation" label="Événement" req opts={['Mariage', 'Naissance, baptême ou baby shower', 'Circoncision', 'Dîner privé', 'Séminaire ou conférence', 'Vernissage ou lancement']} /><Field f={f} k="quantite" label="Nombre d'invités" type="number" /><Field f={f} k="date" label="Date" type="date" /><Field f={f} k="lieu" label="Lieu" /></>}
      <Field f={f} k="message" label={b2b ? 'Personnalisation et précisions' : 'Votre message'} area req={kind === 'contact'} />
      {b2b && demo && <div className="field wide"><label htmlFor="f-file">Logo ou document <small>facultatif, PDF, PNG ou JPG, 5 Mo au plus</small></label><input id="f-file" type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={e => { const x = e.target.files?.[0]; const bad = x && (x.size > 5e6 || !/(pdf|png|jpeg)$/.test(x.type)); setFerr(bad ? 'Ce fichier est trop lourd ou dans un format non accepté.' : ''); setFile(x && !bad ? x.name : ''); if (bad) e.target.value = ''; }} /><p className={ferr ? 'err' : 'hint'}>{ferr || 'Dans la démonstration, seul le nom du fichier est retenu.'}</p></div>}</div>
    {state === 'ko' && <p className="err" role="alert">L'envoi n'a pas abouti. Votre texte est conservé : réessayez, ou appelez la boutique.</p>}
    <button className="btn" disabled={state === 'busy'}>{state === 'busy' ? 'Envoi en cours' : kind === 'contact' ? 'Envoyer mon message' : 'Demander un devis'}</button></form>;
}
export function Entreprises() {
  const db = useDB(); if (!db.site_settings[0].enable_b2b) return <NotFound />;
  return <><section className="b2b-h"><Pic src="entreprise-don.webp" alt="Un coffret blanc offert de la main à la main" eager /><div><h1>Le cadeau que l'on ne laisse pas sur un coin de bureau</h1><p>Coffrets à vos couleurs, logo, rubans, saveurs dédiées. La maison compose, emballe et prépare vos quantités.</p><a href="#devis" onClick={e => { e.preventDefault(); document.getElementById('devis')?.scrollIntoView(); }} className="btn light">Demander un devis</a></div></section>
    <section className="wrap b2b"><h2>Ce que nous préparons pour vous</h2><div className="b2b-l">{[['coffret-noel', 'Coffrets à votre image', "De 4 à 24 pièces, ou le coffret Tulipe. Format, ruban, logo et étui s'adaptent à votre identité.", 'Un étui illustré aux couleurs de fin d’année'], ['tablette-coeurs-fleurs', 'Une pièce pour un message', "Pour Octobre rose, la tablette cœurs se commande selon vos effectifs. D'autres formes peuvent être créées pour vous.", 'Tablette en forme de cœurs'], ['bakoo-coffret', 'Papeterie et chocolat', 'Avec le studio Bakoo, un coffret qui réunit un carnet et une tablette sous le même motif.', 'Carnet et tablette aux motifs graphiques'], ['buffet', 'Vos événements', 'Séminaires, vernissages, lancements : un buffet chocolaté, dressé et servi sur place.', 'Buffet de bonbons']].map(([i, t, d, a]) => <div key={t}><Pic src={i + '.webp'} alt={a} /><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="formband"><div className="wrap narrow"><h2>Parlez-nous de votre projet</h2><QuoteForm kind="entreprise" b2b /></div></section></>;
}
export function SurMesure() {
  const db = useDB(); if (!db.site_settings[0].enable_events) return <NotFound />;
  return <><Crumbs items={[['Sur mesure']]} /><section className="wrap evt-h"><h1>La table où tout le monde revient</h1><p>Plateaux étagés, verrines de mousse, pièces assorties aux fleurs : un buffet chocolaté se prépare avec vous, puis se dresse et se sert le jour même.</p></section><div className="evt-pic"><Pic src="buffet-jardin.webp" alt="Buffet de chocolats et de fleurs blanches dressé dans un jardin" eager /></div>
    <section className="wrap evt"><div><h2>Pour quels moments ?</h2><ul><li>Mariages et réceptions</li><li>Naissances, baptêmes et baby showers</li><li>Circoncisions et réunions de famille</li><li>Dîners privés</li><li>Séminaires et pauses-café</li><li>Vernissages et lancements</li></ul></div><Pic src="buffet.webp" alt="Bonbons alignés sur des présentoirs en miroir" /><div><h2>Ce qui se personnalise</h2><ul><li>Les saveurs, les couleurs et les formes</li><li>Les rubans, les étiquettes et les étuis</li><li>Les petites douceurs à offrir aux invités</li><li>Les bonbonnières, en verre, cuivre, céramique ou plexiglas</li></ul>{db.site_settings[0].enable_configurator && <A to="/coffret" className="link">Composer plutôt un coffret</A>}</div></section>
    <section className="formband"><div className="wrap narrow"><h2>Racontez-nous la fête</h2><QuoteForm kind="evenement" /></div></section></>;
}
export function Contact() {
  const db = useDB(); const s = db.homepage_sections.find(x => x.id === 'boutique')!;
  return <><Crumbs items={[['Nous contacter']]} /><div className="wrap ctc"><div><h1>Nous contacter</h1><p className="lead">Une question sur une création, une commande, une idée ? Écrivez-nous.</p><QuoteForm kind="contact" /></div><Pic src="boutique.webp" alt="Intérieur de la boutique" /></div><Boutique s={{ ...s, cta_label: '' }} db={db} /></>;
}
export function Legal({ k }: { k: 'legal' | 'privacy' }) {
  const s = useDB().site_settings[0]; const t = k === 'legal' ? 'Mentions légales' : 'Politique de confidentialité';
  return <><Crumbs items={[[t]]} /><div className="wrap legal"><h1>{t}</h1>{s[k].split('\n').map((p, i) => <p key={i}>{p}</p>)}</div></>;
}
