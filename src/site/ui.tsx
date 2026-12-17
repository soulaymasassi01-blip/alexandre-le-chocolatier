'use client';
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { useDB } from '../lib/store'; import { A } from '../lib/router';
import { asset, priceOf, AVAIL, isCut } from '../lib/util'; import type { Product } from '../lib/types';

export function Pic({ src, alt = '', className = '', eager, style }: { src: string; alt?: string; className?: string; eager?: boolean; style?: CSSProperties }) {
  const db = useDB(); const m = db.media.find(x => x.id === src || x.src === src);
  return <img src={asset(m?.src ?? src)} alt={alt || m?.alt || ''} className={className} style={style} loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchPriority: 'high' as const } : {})} />;
}
export function Icon({ n, s = 20 }: { n: string; s?: number }) {
  const P: Record<string, ReactNode> = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>, close: <path d="M5 5l14 14M19 5 5 19" />, menu: <path d="M3 8h18M3 16h18" />,
    left: <path d="m14.5 5-7 7 7 7" />, right: <path d="m9.5 5 7 7-7 7" />, down: <path d="m6 9.5 6 6 6-6" />, plus: <path d="M12 5v14M5 12h14" />, minus: <path d="M5 12h14" />,
    pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>, share: <><path d="M12 15V4m0 0L8 8m4-4 4 4" /><path d="M5 12v7h14v-7" /></>, check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
    zoom: <><circle cx="11" cy="11" r="6.500" /><path d="m16 16 4.500 4.500M11 8v6M8 11h6" /></>,
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;
}
export function Card({ p, sizes = '' }: { p: Product; sizes?: string }) {
  const db = useDB(); const [a, b] = p.images; const past = p.availability === 'passee';
  return <article className={`card ${sizes}`}>
    <A to={`/creations/${p.slug}`} className="card-link">
      <div className={`card-pic ${a && isCut(a) ? 'cut' : ''}`} style={a && isCut(a) ? { background: db.flavors.find(f => a.startsWith(f.image + '-'))?.color } : undefined}>
        {a ? <Pic src={a} alt={p.name} /> : <span className="nopic">Photo à venir</span>}
        {b && !isCut(b) && <Pic src={b} className="alt" alt="" />}
        {past && <span className="flag">Édition passée</span>}{p.availability === 'commande' && <span className="flag">Sur commande</span>}
      </div>
      <h3>{p.name}</h3>
      <p className="card-meta"><span>{[p.pieces && `${p.pieces} pièces`, p.weight || (!p.pieces && p.format)].filter(Boolean).join(', ') || p.flavor}</span><strong>{priceOf(p, db)}{p.unit && p.price_millimes != null && <small> {p.unit}</small>}</strong></p>
    </A>
  </article>;
}
export const availText = (p: Product) => AVAIL[p.availability];
export function Rail({ children, label }: { children: ReactNode; label: string }) {
  const r = useRef<HTMLDivElement>(null); const [e, setE] = useState([true, false]);
  const upd = () => { const x = r.current; if (x) setE([x.scrollLeft < 8, x.scrollLeft + x.clientWidth > x.scrollWidth - 8]); };
  useEffect(() => { r.current?.scrollTo({ left: 0 }); upd(); const o = new ResizeObserver(upd); if (r.current) o.observe(r.current); return () => o.disconnect(); }, [children]);
  const go = (d: number) => r.current?.scrollBy({ left: d * r.current.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <div className="rail-wrap"><div className="rail" ref={r} onScroll={upd} role="region" aria-label={label} tabIndex={0}>{children}</div>
    <div className="rail-nav"><button className="round" onClick={() => go(-1)} disabled={e[0]} aria-label="Créations précédentes"><Icon n="left" /></button><button className="round" onClick={() => go(1)} disabled={e[1]} aria-label="Créations suivantes"><Icon n="right" /></button></div></div>;
}
/** Cartouche : le cadre du logo, ouvert en son milieu pour laisser passer un intitulé. */
export const Cartouche = ({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) => <fieldset className={`cartouche ${className}`}><legend>{label}</legend>{children}</fieldset>;
export function Crumbs({ items }: { items: [string, string?][] }) {
  return <nav className="crumbs wrap" aria-label="Fil d'Ariane"><ol><li><A to="/">Accueil</A></li>{items.map(([l, to]) => <li key={l}>{to ? <A to={to}>{l}</A> : <span aria-current="page">{l}</span>}</li>)}</ol></nav>;
}
export function Dialog({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const r = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = r.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return <dialog ref={r} className={`dlg ${wide ? 'wide' : ''}`} onClose={onClose} onClick={e => { if (e.target === r.current) onClose(); }} aria-label={title}>{open && <div className="dlg-in"><header><h2>{title}</h2><button className="round" onClick={onClose} aria-label="Fermer"><Icon n="close" /></button></header>{children}</div>}</dialog>;
}
