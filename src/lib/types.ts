export type Publication = 'publie' | 'brouillon' | 'archive';
export type Verification = 'confirmee' | 'a_verifier' | 'non_disponible';
export type PriceStatus = 'confirme' | 'releve' | 'fictif';
export type Availability = 'boutique' | 'commande' | 'saison' | 'passee';

export interface Variant { name: string; price_millimes: number | null }
export interface Product {
  id: string; slug: string; name: string; description: string;
  category_ids: string[]; collection_ids: string[]; occasions: string[];
  price_millimes: number | null; price_status: PriceStatus; unit: string;
  weight: string; format: string; pieces: number | null; flavor: string;
  variants: Variant[]; images: string[]; availability: Availability;
  customizable: boolean; verification: Verification; publication: Publication;
  featured: boolean; position: number; source_url: string; source_date: string;
  internal_note: string; updated_at: string;
}
export interface Category { id: string; slug: string; name: string; description: string; image: string; parent_id: string | null; position: number; visible: boolean }
export interface Collection {
  id: string; slug: string; name: string; kind: 'permanente' | 'saisonniere' | 'collaboration' | 'edition_limitee';
  intro: string; body: string; image: string; gallery: string[]; season: string;
  starts_at: string; ends_at: string; visible: boolean; position: number; source_url: string;
}
export interface Flavor { id: string; name: string; chocolate: 'noir' | 'lait' | 'blanc'; image: string; color: string; note: string; available: boolean; position: number }
export interface GiftBox { id: string; name: string; tagline: string; capacity: number; cols: number; image: string; price_millimes: number | null; price_status: PriceStatus; available: boolean; min_quantity: number; position: number }
export interface Option { id: string; kind: 'ruban' | 'extra'; name: string; color: string; supplement_millimes: number; available: boolean; position: number }
export interface Media { id: string; src: string; alt: string; kind: string; source_url: string; published_at: string; rights: 'a_obtenir' | 'autorise' | 'refuse'; position: number }
export interface InstaPost { id: string; url: string; caption: string; date: string; image: string; product_id: string | null; collection_id: string | null; on_home: boolean; validated: boolean; position: number }
export interface HomeSection { id: string; label: string; title: string; text: string; image: string; cta_label: string; cta_href: string; visible: boolean; position: number }
export type RequestStatus = 'nouveau' | 'en_cours' | 'contacte' | 'devis_envoye' | 'accepte' | 'traite' | 'archive';
export interface Request { id: string; kind: 'contact' | 'devis' | 'entreprise' | 'evenement' | 'coffret'; status: RequestStatus; name: string; company: string; email: string; phone: string; subject: string; message: string; details: Record<string, string>; notes: string; fictitious: boolean; created_at: string }
export interface Log { id: string; at: string; who: string; action: string }
export interface Settings {
  id: 'site'; brand: string; baseline: string; address: string; address_verified: boolean; phones: string[]; whatsapp: string; email: string;
  instagram: string; facebook: string; tiktok: string; linkedin: string; hours: string; seo_title: string; seo_description: string;
  legal: string; privacy: string; logo: string; favicon: string; enable_configurator: boolean; enable_events: boolean; enable_b2b: boolean; show_prices: boolean;
}
export interface DB {
  products: Product[]; categories: Category[]; collections: Collection[]; flavors: Flavor[]; gift_boxes: GiftBox[];
  customization_options: Option[]; media: Media[]; instagram_posts: InstaPost[]; homepage_sections: HomeSection[];
  requests: Request[]; audit_logs: Log[]; site_settings: Settings[];
}
export type Table = keyof DB;
