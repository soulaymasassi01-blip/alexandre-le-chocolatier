# Alexandre Le Chocolatier

Site vitrine, configurateur de coffrets et administration. Démonstration privée, non officielle.

## Voir la démonstration
Ouvrez `demo-alexandre-le-chocolatier.html` dans un navigateur. Tout est dans ce fichier ; l'administration est à `#/admin`.

## Lancer le projet (Node 22)
```
npm install
npm run dev          # http://localhost:3000, en mode démonstration
npm run demo:build   # fichier unique dans dist-demo/
npm run test:db      # 24 contrôles : migrations, contenu, droits
npm run test:e2e     # 43 contrôles ; demande Python, Playwright et Chrome (variable CHROME)
npm run docs:inventory
```

## Organisation
`src/site` pages publiques, `src/admin` administration, `src/data/seed.ts` contenu de départ, `src/lib` données, navigation, Supabase. `app/` est la coque Next.js, `demo/` la coque autonome : les deux affichent les mêmes composants.

## Passer en production
1. Créez un projet Supabase. Exécutez `0001_schema.sql`, `0002_storage.sql`, puis `seed.sql`.
2. Désactivez l'inscription libre. Créez le premier compte dans Authentication, puis : `insert into profiles (id, full_name, role_id) values ('<uuid>', 'Nom', 'admin');`
3. Renseignez les variables de `.env.example` sur l'hébergeur (Vercel, par exemple).
4. Ajoutez `https://votre-domaine/connexion` aux adresses de redirection Supabase.
5. Passez les prix au statut « Confirmé », réglez les droits des photos, puis ouvrez le site.
6. Activez les sauvegardes Supabase.

Dès que Supabase est configuré, le bandeau de démonstration disparaît et le site devient indexable.

## État réel
**Vérifié** : démonstration complète (43 contrôles), build Next.js, migrations et droits sur PostgreSQL embarqué (24 contrôles).

**Écrit mais jamais essayé sur un vrai projet Supabase** : connexion, réinitialisation du mot de passe, enregistrement depuis l'administration, envoi des formulaires, téléversement.

**Pas encore fait** : pièce jointe des formulaires en production, e-mail d'alerte à chaque demande, gestion des comptes dans l'administration, arabe et anglais, mesure Lighthouse, test dans le navigateur intégré d'Instagram.

## Écarts avec le cahier des charges
- Pas de Tailwind, Motion, shadcn/ui, React Hook Form ni TanStack Table : du CSS avec jetons et des composants propres au projet, pour un site plus léger.
- Tables regroupées : `quote_requests`, `contact_messages` et `customization_requests` forment `requests` ; `banners` vit dans `homepage_sections` et `collections` ; `collaborations` est un type de collection ; `stores` est dans `site_settings` (une seule boutique) ; `gift_box_options` est couvert par `customization_options`.
