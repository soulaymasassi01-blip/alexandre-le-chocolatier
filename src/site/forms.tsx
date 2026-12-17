'use client';
import { useState, type ReactNode } from 'react';
import { useStore } from '../lib/store'; import type { Request } from '../lib/types';

export type Values = Record<string, string>;
export const FICTIF: Values = { nom: 'Prénom Nom (fictif)', email: 'exemple@exemple.tn', telephone: '00 000 000' };
export function useForm(init: Values, required: string[]) {
  const [v, setV] = useState<Values>(init); const [err, setErr] = useState<Values>({});
  const check = (k: string, x: string) => required.includes(k) && !x.trim() ? 'Ce champ est nécessaire pour vous répondre.' : k === 'email' && x && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x) ? "L'adresse doit ressembler à nom@domaine.tn." : k === 'telephone' && x && x.replace(/\D/g, '').length < 8 ? 'Un numéro tunisien compte 8 chiffres.' : '';
  return { v, err, set: (k: string, x: string) => { setV(o => ({ ...o, [k]: x })); if (err[k] && !check(k, x)) setErr(e => ({ ...e, [k]: '' })); }, blur: (k: string) => setErr(e => ({ ...e, [k]: check(k, v[k] ?? '') })), fill: (o: Values) => { setV(x => ({ ...x, ...o })); setErr({}); },
    valid: () => { const e = Object.fromEntries(Object.keys({ ...v, ...Object.fromEntries(required.map(r => [r, ''])) }).map(k => [k, check(k, v[k] ?? '')])); setErr(e); const k = Object.keys(e).find(x => e[x]); if (k) document.getElementById('f-' + k)?.focus(); return !k; } };
}
export type Form = ReturnType<typeof useForm>;
export function Field({ f, k, label, type = 'text', opts, area, hint, req }: { f: Form; k: string; label: string; type?: string; opts?: string[]; area?: boolean; hint?: string; req?: boolean }) {
  const p = { id: 'f-' + k, value: f.v[k] ?? '', onChange: (e: { target: { value: string } }) => f.set(k, e.target.value), onBlur: () => f.blur(k), 'aria-invalid': !!f.err[k], 'aria-describedby': `h-${k}`, required: req };
  return <div className={`field ${area ? 'wide' : ''}`}><label htmlFor={'f-' + k}>{label}{!req && <small> facultatif</small>}</label>{opts ? <select {...p}><option value="">Choisir</option>{opts.map(o => <option key={o}>{o}</option>)}</select> : area ? <textarea rows={4} {...p} /> : <input type={type} {...p} autoComplete={({ email: 'email', telephone: 'tel', nom: 'name', entreprise: 'organization' } as Values)[k]} min={type === 'number' ? 1 : type === 'date' ? new Date().toISOString().slice(0, 10) : undefined} />}
    <p id={`h-${k}`} className={f.err[k] ? 'err' : 'hint'}>{f.err[k] || hint}</p></div>;
}
export function DemoNote({ onFill }: { onFill: () => void }) {
  const { demo } = useStore(); if (!demo) return null;
  return <div className="demonote"><p><b>Formulaire de démonstration.</b> Rien n'est envoyé : la demande apparaît seulement dans l'administration, sur cet appareil. N'y mettez pas de vraies coordonnées.</p><button type="button" className="btn line small" onClick={onFill}>Remplir avec un exemple</button></div>;
}
export function useSend() {
  const { submit, demo } = useStore(); const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'ko'>('idle');
  return { state, setState, send: async (r: Pick<Request, 'kind' | 'subject' | 'details'>, v: Values) => {
    setState('busy');
    try { await submit({ id: crypto.randomUUID(), status: 'nouveau', name: v.nom ?? '', company: v.entreprise ?? '', email: v.email ?? '', phone: v.telephone ?? '', message: v.message ?? '', notes: '', fictitious: demo, created_at: new Date().toISOString(), ...r }); setState('ok'); } catch { setState('ko'); } } };
}
export function Sent({ children, again }: { children?: ReactNode; again: () => void }) {
  const { demo } = useStore();
  return <div className="sent" role="status"><h2>{demo ? 'Demande enregistrée dans la démonstration' : 'Votre demande est arrivée'}</h2><p>{demo ? "Retrouvez-la dans l'administration, rubrique Demandes." : 'La maison vous répondra avec un devis. Aucune commande n’est passée à ce stade.'}</p>{children}<button className="link" onClick={again}>Préparer une autre demande</button></div>;
}
