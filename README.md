# Site Aurélia Vetnurse

Site statique prêt pour GitHub Pages.

## Mise en ligne
Le site est publié par GitHub Pages : Settings → Pages → *Deploy from a branch*, branche `main`, dossier `/ (root)`.

Une fois le domaine aureliavetnurse.fr acheté chez Ionos, dans Ionos → Domaines → DNS :
1. Supprimer les enregistrements A, AAAA et CNAME créés par défaut sur `@` et `www` (ne pas toucher aux MX ni aux TXT).
2. Ajouter 4 enregistrements **A** sur `@` : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
3. Ajouter 1 enregistrement **CNAME** sur `www` : `aureliavn.github.io`
4. Dans GitHub, Settings → Pages : vérifier que le domaine est `aureliavetnurse.fr`, puis cocher **Enforce HTTPS** une fois le certificat prêt (jusqu'à 24h).

## Fichiers
- `*.html` : une page = un fichier
- `css/style.css` : couleurs, polices, boutons, en-tête, pied de page
- `js/site.js` : menu mobile, témoignages, newsletter
- `assets/` : photos, logos, polices, PDF

L'en-tête et le pied de page sont répétés dans chaque page : une modification doit être reportée dans les 9 fichiers.

## Pages
- `index.html` : Accueil
- `bilan-nutrition.html` : Bilan nutrition
- `formations.html` : Formations
- `formation-nutrition.html` : Formation nutrition
- `formation-premiers-secours.html` : Formation premiers secours
- `accompagnement-professionnel.html` : Accompagnement professionnel
- `a-propos.html` : A propos
- `contact.html` : Contact
- `mentions-legales.html` : Mentions legales

## Modifier un texte
Ouvre le fichier `.html` de la page sur GitHub, clique sur le crayon, modifie le texte, puis *Commit changes*. Le site se met à jour en 1 à 2 minutes.
