'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useStore } from '../lib/store'; import { A, useRoute } from '../lib/router'; import { Icon, Pic } from './ui';
import { byPos, liveCollections, norm, priceOf, published } from '../lib/util';

export default function Layout({ children }: { children: ReactNode }) {
  const { db, demo, message } = useStore(); const r = useRoute(); const s = db.site_settings[0];
  const [mega, setMega] = useState(false); const [menu, setMenu] = useState(false); const [find, setFind] = useState(false);
  const cats = byPos(db.categories).filter(c => c.visible && !c.parent_id); const cols = liveCollections(db);
  const home = r.path === '/'; const last = useRef(r.path);
  useEffect(() => { setMega(false); setMenu(false); setFind(false); if (last.current !== r.path) { window.scrollTo(0, 0); last.current = r.path; } }, [r.path]);
  useEffect(() => { document.documentElement.style.overflow = menu ? 'hidden' : ''; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMega(false); setMenu(false); setFind(false); } }; addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.documentElement.style.overflow = ''; }; }, [menu]);
  const nav: [string, string][] = [["L'univers Alexandre", '/univers'], ['Nos créations', '/creations'], ["L'art d'offrir", '/offrir'], ...(s.enable_events ? [['Sur mesure', '/sur-mesure'] as [string, string]] : []), ...(s.enable_b2b ? [['Entreprises', '/entreprises'] as [string, string]] : []), ['Nous contacter', '/contact']];
  const on = (to: string) => r.path === to || (to !== '/' && r.path.startsWith(to + '/'));
  return <div className="site">
    <a className="skip" href="#contenu" onClick={e => { e.preventDefault(); document.getElementById('contenu')?.focus(); }}>Aller au contenu</a>
    {demo && <div className="demobar"><p><b>Démonstration privée.</b> Ce n'est pas le site officiel de la maison. Les prix sont indicatifs et aucune demande n'est envoyée.</p><A to="/admin">Ouvrir l'administration</A></div>}
    <header className={`head ${home ? 'home' : ''}`} onMouseLeave={() => setMega(false)}>
      <div className="head-top wrap">
        <button className="ico only-m" onClick={() => setMenu(true)} aria-label="Ouvrir le menu" aria-expanded={menu}><Icon n="menu" s={24} /></button>
        <button className="searchbtn" onClick={() => setFind(true)}><Icon n="search" /><span>Rechercher une création</span></button>
        <A to="/" className="logo" aria-label={`${s.brand}, accueil`}><Pic src={s.logo} alt={s.brand} eager /></A>
        <div className="head-right"><A to="/collections" className="quiet">Collections</A>{s.enable_configurator && <A to="/coffret" className="btn small">Composer un coffret</A>}</div>
      </div>
      <nav className="head-nav wrap" aria-label="Navigation principale">{nav.map(([l, to]) => to === '/creations'
        ? <span key={to} className="has-mega" onMouseEnter={() => setMega(true)}><A to={to} className={on(to) ? 'on' : ''}>{l}</A><button aria-label="Afficher les catégories" aria-expanded={mega} onClick={() => setMega(!mega)}><Icon n="down" s={14} /></button></span>
        : <A key={to} to={to} className={on(to) ? 'on' : ''} onMouseEnter={() => setMega(false)}>{l}</A>)}</nav>
      {mega && <div className="mega"><div className="wrap">
        <div className="mega-cats">{cats.map(c => <A key={c.id} to={`/creations?categorie=${c.slug}`} onClick={() => setMega(false)}><span className="dome"><Pic src={c.image} alt="" /></span>{c.name}</A>)}</div>
        <div className="mega-cols"><h2>Collections</h2>{cols.slice(0, 6).map(c => <A key={c.id} to={`/collections/${c.slug}`}>{c.name}</A>)}<A to="/collections" className="link">Toutes les collections</A></div>
      </div></div>}
    </header>
    {menu && <div className="mmenu" role="dialog" aria-modal="true" aria-label="Menu"><div className="mmenu-top"><button autoFocus className="ico" onClick={() => setMenu(false)} aria-label="Fermer le menu"><Icon n="close" s={24} /></button><Pic src="logo-clair.png" alt="" /></div>
      <nav>{nav.map(([l, to]) => <A key={to} to={to} onClick={() => setMenu(false)}>{l}</A>)}</nav>
      <div className="mmenu-cats">{cats.map(c => <A key={c.id} to={`/creations?categorie=${c.slug}`} onClick={() => setMenu(false)}>{c.name}</A>)}<A to="/collections" onClick={() => setMenu(false)}>Collections</A></div>
      {s.enable_configurator && <A to="/coffret" className="btn light" onClick={() => setMenu(false)}>Composer un coffret</A>}</div>}
    {find && <Search onClose={() => setFind(false)} />}
    <main id="contenu" tabIndex={-1}>{children}</main>
    <Footer nav={nav} />
    <div className={`toast ${message ? 'in' : ''}`} role="status" aria-live="polite">{message}</div>
  </div>;
}
function Search({ onClose }: { onClose: () => void }) {
  const { db } = useStore(); const r = useRoute(); const [q, setQ] = useState(''); const n = norm(q.trim());
  const hits = n ? published(db).filter(p => norm([p.name, p.flavor, p.description].join(' ')).includes(n)).sort((a, b) => +norm(b.name).includes(n) - +norm(a.name).includes(n)).slice(0, 6) : [];
  return <div className="find" role="dialog" aria-modal="true" aria-label="Recherche" onClick={e => e.target === e.currentTarget && onClose()}><div className="find-in">
    <form className="wrap" onSubmit={e => { e.preventDefault(); r.go(`/creations?q=${encodeURIComponent(q)}`); onClose(); }}><label htmlFor="q">Que cherchez-vous ?</label><div><input id="q" autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="pistache, coffret, granola" autoComplete="off" /><button type="button" className="round" onClick={onClose} aria-label="Fermer la recherche"><Icon n="close" /></button></div></form>
    {n && <div className="wrap find-res">{hits.map(p => <A key={p.id} to={`/creations/${p.slug}`} onClick={onClose}><Pic src={p.images[0]} alt="" /><span><b>{p.name}</b>{priceOf(p, db)}</span></A>)}{!hits.length && <p>Aucune création ne porte ce nom. Essayez une saveur, comme « noisette » ou « citron ».</p>}</div>}
  </div></div>;
}
function Footer({ nav }: { nav: [string, string][] }) {
  const { db } = useStore(); const s = db.site_settings[0];
  return <footer className="foot"><div className="wrap foot-in">
    <div><Pic src="logo-clair.png" alt={s.brand} className="foot-logo" /></div>
    <nav aria-label="Pied de page"><h2>La maison</h2>{nav.map(([l, to]) => <A key={to} to={to}>{l}</A>)}</nav>
    <div><h2>Nous joindre</h2><p>{s.address}</p>{s.phones.map(p => <A key={p} to={`tel:${p.replace(/\s/g, '')}`}>{p}</A>)}<A to={`mailto:${s.email}`}>{s.email}</A></div>
    <div><h2>Nous suivre</h2>{([['Instagram', s.instagram], ['Facebook', s.facebook], ['TikTok', s.tiktok], ['LinkedIn', s.linkedin]] as const).filter(x => x[1]).map(([l, u]) => <A key={l} to={u}>{l}</A>)}</div>
  </div><div className="wrap foot-legal"><A to="/mentions-legales">Mentions légales</A><A to="/confidentialite">Confidentialité</A></div></footer>;
}
