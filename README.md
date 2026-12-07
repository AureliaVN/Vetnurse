# Site Aurélia Vetnurse

Site statique prêt pour GitHub Pages.

## Mise en ligne
1. Crée un dépôt public sur GitHub (ex. `aureliavetnurse-site`).
2. Glisse **tout le contenu** de ce dossier à la racine du dépôt (Add file → Upload files), y compris les fichiers `CNAME` et `.nojekyll`.
3. Settings → Pages → Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
4. Chez ton registrar (là où est le domaine aureliavetnurse.fr), remplace les DNS Jimdo par :
   - 4 enregistrements **A** sur `@` : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 enregistrement **CNAME** sur `www` : `<ton-pseudo>.github.io`
5. Dans Settings → Pages, coche **Enforce HTTPS** une fois le certificat prêt (jusqu'à 24h).

## Pages
- `index.html` : Accueil B
- `bilan-nutrition.html` : Bilan nutrition v2
- `formations.html` : Formations
- `formation-nutrition.html` : Formation nutrition
- `formation-premiers-secours.html` : Formation premiers secours
- `accompagnement-professionnel.html` : Accompagnement professionnel
- `a-propos.html` : A propos
- `contact.html` : Contact
- `mentions-legales.html` : Mentions legales

## Modifier un texte
Ouvre le fichier `.html` de la page sur GitHub, clique sur le crayon, modifie le texte, puis *Commit changes*. Le site se met à jour en 1 à 2 minutes.
