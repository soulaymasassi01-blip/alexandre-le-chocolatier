"""Tests de bout en bout de la démonstration. Lancer après `npm run demo:build`."""
import asyncio, json, os, pathlib, tempfile
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent; URL = (ROOT / 'dist-demo/index.html').as_uri(); CH = os.environ.get('CHROME', '/usr/bin/google-chrome')
res = []; errs = []
def ok(n, c, d=''): res.append((n, bool(c), str(d))); print('OK ' if c else 'KO ', n, d)
PAGES = ['/', '/creations', '/creations/granite', '/creations/bonbon-pistache', '/collections', '/collections/ramadan', '/offrir', '/coffret', '/univers', '/entreprises', '/sur-mesure', '/contact', '/mentions-legales', '/admin', '/admin/produits', '/admin/produits/granite', '/admin/medias', '/admin/accueil', '/admin/demandes', '/admin/transfert', '/admin/parametres', '/admin/coffrets']
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CH); cx = await b.new_context(viewport={'width': 1440, 'height': 900}, accept_downloads=True); g = await cx.new_page(); g.set_default_timeout(6000)
        g.on('pageerror', lambda e: errs.append(str(e))); g.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        async def go(r): await g.goto(URL + '#' + r); await g.wait_for_timeout(250)
        txt = lambda s: g.locator(s).first.inner_text()
        await go('/'); ok('Accueil : titre', 'belle expression' in await txt('h1'))
        await g.get_by_role('button', name='Rechercher une création').click(); await g.fill('#q', 'PATE a tartiner'); ok('Recherche sans accents', 'Pâte à tartiner' in await txt('.find-res')); await g.keyboard.press('Escape')
        await g.get_by_role('button', name='Citron', exact=True).click(); ok('Bonbons signature : changement de saveur', 'citron' in (await txt('.sig-stage p')).lower())
        await go('/creations'); n0 = await txt('.cat-bar p'); await g.get_by_role('button', name='Tablettes').click(); await g.wait_for_timeout(150); n1 = await txt('.cat-bar p'); ok('Filtre par catégorie', n0 != n1, f'{n0} puis {n1}')
        await g.get_by_role('button', name='De 10 à 30 DT').click(); await g.wait_for_timeout(150); ok('Filtres combinés', int((await txt('.cat-bar p')).split()[0]) <= int(n1.split()[0]), await txt('.cat-bar p'))
        await g.select_option('.sort select', 'prix'); await g.wait_for_timeout(150); pr = [float(x.split(' DT')[0].replace(',', '.')) for x in await g.locator('.card-meta strong').all_inner_texts()]; ok('Tri par prix croissant', pr == sorted(pr), pr)
        await g.get_by_role('button', name='Réinitialiser les filtres').click(); await g.wait_for_timeout(150); ok('Réinitialisation', await txt('.cat-bar p') == n0)
        await go('/creations?q=zzz'); ok('État vide', 'Rien ne correspond' in await txt('.empty'))
        await go('/creations/cookies'); await g.locator('.gal-th button').nth(1).click(); await g.locator('.gal-main button').nth(1).click(); ok('Galerie et zoom', await g.locator('dialog[open]').count() == 1); await g.keyboard.press('Escape')
        await g.get_by_role('button', name='Écrire sur WhatsApp').click(); ok('WhatsApp simulé, message prérempli', 'Cookies' in await txt('.wa')); await g.keyboard.press('Escape')
        # configurateur
        await go('/coffret'); ok('Étape bloquée sans occasion', await g.get_by_role('button', name='Continuer').is_disabled()); await g.get_by_role('button', name='Anniversaire').click(); await g.get_by_role('button', name='Continuer').click(); await g.locator('.fmt button').nth(0).click(); await g.get_by_role('button', name='Continuer').click()
        for _ in range(5): await g.locator('.flv-add').nth(0).click()
        ok('Capacité respectée', '4 sur 4' in await txt('.cfg-count') and 'complet' in await txt('.cfg-count')); await g.locator('.slot').nth(0).click(); ok('Retrait d’un bonbon', '3 sur 4' in await txt('.cfg-count')); await g.locator('.flv-add').nth(3).click(); await g.get_by_role('button', name='Continuer').click()
        await g.get_by_label('Carte écrite à la main').check(); await g.fill('#mot', 'Bon anniversaire'); await g.fill('#nb', '3'); ok('Estimation (15 + 3) x 3', (await txt('.cfg-price b')).replace('\u00a0', ' ') == '54 DT', await txt('.cfg-price b')); await g.get_by_role('button', name='Continuer').click()
        await g.get_by_role('button', name='Demander mon devis').click(); ok('Validation du formulaire', await g.locator('.field .err').count() == 2); await g.get_by_role('button', name='Remplir avec un exemple').click(); await g.get_by_role('button', name='Demander mon devis').click(); ok('Demande enregistrée', await g.locator('.sent').count() == 1)
        await go('/admin/demandes'); ok('Demande visible dans l’administration', 'Coffret 4 pièces, 3 exemplaires' in await txt('.reqs')); await g.locator('.reqs button').first.click(); await g.get_by_label('Statut').last.select_option('devis_envoye'); ok('Changement de statut', 'Devis envoyé' in await txt('.toast')); await g.keyboard.press('Escape')
        async with g.expect_download() as d: await g.get_by_role('button', name='Exporter en CSV').click()
        ok('Export CSV des demandes', (await d.value).suggested_filename.endswith('.csv'))
        # produits
        await go('/admin/produits'); await g.fill('.asearch', 'granite'); await g.locator('.cellbtn').first.click(); await g.locator('.pe input').fill('4,500'); await g.get_by_role('button', name='Valider').click(); await g.wait_for_timeout(300); await g.reload(); await g.wait_for_timeout(500); await go('/creations/granite'); ok('Prix modifié, conservé après rechargement', '4,500' in await txt('.price'), await txt('.price')); ok('Mention « indicatif » retirée une fois confirmé', 'Prix indicatif' not in await txt('.info'))
        await go('/admin/produits/nouveau'); await g.get_by_label('Nom', exact=True).fill('Création de test'); await g.get_by_role('button', name='Publier', exact=True).click(); ok('Publication refusée sans photo', 'photo' in await txt('.abox')); await g.get_by_role('button', name='Ajouter une photo').click(); await g.locator('.pick button').nth(3).click(); await g.get_by_role('button', name='Terminer').click(); await g.get_by_role('button', name='Bonbons', exact=True).click(); await g.get_by_role('button', name='Publier', exact=True).click(); await g.wait_for_timeout(200); await go('/creations/creation-de-test'); ok('Création puis publication', 'Création de test' in await txt('h1'))
        await go('/admin/produits'); await g.fill('.asearch', 'création de test'); await g.locator('tbody input[type=checkbox]').first.check(); await g.get_by_role('button', name='Dépublier').click(); await go('/creations/creation-de-test'); ok('Dépublication : fiche invisible', 'fondu' in await txt('h1'))
        await go('/admin/produits'); await g.fill('.asearch', 'création de test'); await g.locator('tbody input[type=checkbox]').first.check(); await g.locator('.bulk .danger').click(); ok('Confirmation avant suppression', await g.locator('dialog[open]').count() == 1); await g.get_by_role('button', name='Supprimer définitivement').click(); ok('Suppression', await g.locator('tbody tr').count() == 0)
        await g.fill('.asearch', 'mousse'); await g.locator('thead input').check(); await g.get_by_label('Variation de prix en pourcentage').fill('+10'); await g.get_by_role('button', name='Appliquer aux prix').click(); ok('Hausse groupée de 10 %', '15,400' in await txt('tbody'))
        # catégorie, accueil, réglages
        await go('/admin/categories'); await g.get_by_role('button', name='Ajouter une catégorie').click(); await g.locator('dialog[open]').get_by_label('Nom').fill('Glaces'); await g.locator('dialog[open]').get_by_role('button', name='Enregistrer').click(); await go('/creations'); ok('Nouvelle catégorie visible sur le site', 'Glaces' in await txt('.cat-cats'))
        await go('/admin/accueil'); await g.get_by_role('button', name='Bannière').first.click(); await g.locator('dialog[open]').get_by_label('Titre').fill('Le goût de l’exception.'); await g.locator('dialog[open]').get_by_role('button', name='Enregistrer').click(); await go('/'); ok('Titre de l’accueil modifiable', 'exception' in await txt('h1'))
        await go('/admin/coffrets'); await g.get_by_label('Configurateur visible').uncheck(); await go('/'); ok('Configurateur désactivable', await g.get_by_role('link', name='Composer un coffret').count() == 0)
        # médias
        await go('/admin/medias'); await g.locator('input[type=file]').set_input_files(str(ROOT / 'public/img/granite.webp')); await g.wait_for_timeout(700); ok('Import d’une photo', 'importé' in await txt('.toast')); await g.locator('.mgrid button').first.click(); await g.get_by_label('Recadrer').select_option('1:1'); await g.get_by_role('button', name='Enregistrer une copie recadrée').click(); await g.wait_for_timeout(500); ok('Recadrage', 'recadrée' in await txt('.toast')); await g.keyboard.press('Escape')
        # import CSV
        f = pathlib.Path(tempfile.mkdtemp()) / 'prix.csv'; f.write_text('slug;nom;prix_dt\ngranite;Granite;5,25\ngranite;Granite;6\nx;;3\nnouveau-truc;Nouveau truc;abc\nrocher-test;Rocher test;12\n', encoding='utf-8')
        await go('/admin/transfert'); await g.locator('input[type=file]').set_input_files(str(f)); await g.wait_for_timeout(200); t = await txt('.tw'); s = await txt('.impsum'); ok('Import : aperçu, doublons et erreurs', all(x in t for x in ['Doublon', 'Nom manquant', 'Prix illisible']) and 'Nouveau : 1' in s and 'Mise à jour : 1' in s, s); await g.get_by_role('button', name='Importer 2 produits').click(); await go('/creations/granite'); ok('Import appliqué', '5,250' in await txt('.price'))
        await go('/admin/instagram'); await g.fill('.atools input', 'https://www.instagram.com/p/TESTabc123/'); await g.get_by_role('button', name='Ajouter la publication').click(); ok('Ajout d’une publication', 'TESTabc123' in await txt('.mlist'))
        await go('/admin/historique'); ok('Historique', await g.locator('.logs li').count() > 8)
        await g.select_option('.aside-b select', 'Éditeur'); ok('Éditeur : accès réservé', 'Accès réservé' in await txt('.adm main')); await g.select_option('.aside-b select', 'Administrateur')
        await go('/admin/transfert'); await g.get_by_role('button', name='Réinitialiser la démonstration').click(); await g.get_by_role('button', name='Réinitialiser', exact=True).click(); await g.wait_for_timeout(200); await go('/creations/granite'); ok('Réinitialisation de la démo', '4 DT' in (await txt('.price')).replace('\u00a0', ' '))
        # liens internes
        bad = []; seen = set(); todo = list(PAGES)
        while todo:
            r = todo.pop()
            if r in seen: continue
            seen.add(r); await g.evaluate('h=>{location.hash=h}', '#' + r); await g.wait_for_timeout(35)
            if await g.locator('.nf,.aempty a[href="#/admin"]').count(): bad.append(r)
            if not r.startswith('/admin'): todo += [h[1:] for h in await g.eval_on_selector_all('a[href^="#/"]', 'a=>a.map(x=>x.getAttribute("href"))') if '?' not in h and h[1:] not in seen]
        ok(f'Liens internes ({len(seen)} pages)', not bad, bad)
        imgs = await g.evaluate("Object.keys(__ALX_IMG).length"); ok('Médias intégrés', imgs > 100, imgs)
        # responsive
        over = []; small = []
        for w in [375, 390, 430, 768, 1024, 1440, 1920]:
            await g.set_viewport_size({'width': w, 'height': 844 if w < 800 else 900})
            for r in PAGES:
                await g.evaluate('h=>{location.hash=h}', '#' + r); await g.wait_for_timeout(60); o = await g.evaluate('document.documentElement.scrollWidth-innerWidth')
                if o > 0: over.append((w, r, o))
                if w == 375: small += [(r, x) for x in await g.evaluate("[...document.querySelectorAll('button,.btn,.ab')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&(r.height<24||r.width<24)}).map(e=>(e.ariaLabel||e.innerText).slice(0,30))")]
        ok('Aucun débordement, 7 largeurs', not over, over); ok('Cibles tactiles d’au moins 24 px (WCAG 2.2)', not small, small[:8])
        ok('Aucune erreur JavaScript', not errs, errs[:3])
        # captures
        for n, r in [('accueil', '/'), ('catalogue', '/creations'), ('fiche', '/creations/tablette-pistache-et-kunafa'), ('bonbon', '/creations/bonbon-pistache'), ('coffret', '/coffret'), ('collection', '/collections/ramadan'), ('collections', '/collections'), ('offrir', '/offrir'), ('univers', '/univers'), ('entreprises', '/entreprises'), ('sur-mesure', '/sur-mesure'), ('contact', '/contact'), ('admin', '/admin'), ('admin-produits', '/admin/produits'), ('admin-medias', '/admin/medias')]:
            for d, w, h in [('desktop', 1440, 900), ('mobile', 390, 844)]:
                await g.set_viewport_size({'width': w, 'height': h}); await go(r)
                if n == 'coffret':
                    await g.reload(); await g.wait_for_timeout(300); await g.get_by_role('button', name='Anniversaire').click(); await g.get_by_role('button', name='Continuer').click(); await g.get_by_role('button', name='Continuer').click(); await g.get_by_role('button', name='Laisser la maison choisir').click(); await g.evaluate('scrollTo(0,0)'); await g.wait_for_timeout(300)
                H = await g.evaluate('document.documentElement.scrollHeight')
                for y in range(0, H, 800): await g.evaluate(f'scrollTo(0,{y})'); await g.wait_for_timeout(15)
                await g.evaluate('scrollTo(0,0)'); await g.wait_for_timeout(350); await g.screenshot(path=str(ROOT / f'captures/{n}-{d}.jpg'), type='jpeg', quality=78, full_page=True)
        await b.close()
    k = sum(c for _, c, _ in res); (ROOT / 'docs/resultats-tests.json').write_text(json.dumps([{'test': a, 'reussi': c, 'detail': d} for a, c, d in res], ensure_ascii=False, indent=1)); print(f'{k}/{len(res)}')
asyncio.run(main())
