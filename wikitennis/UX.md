# UX

## 1. Pour qui, pour quoi

- **Persona :** Léa, 24 ans, étudiante : elle suit le tennis sur son téléphone et se perd dans les sites de sport trop chargés. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Vérifier en quelques secondes où en est un joueur : son classement et son dernier match. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** une fiche claire par joueur, sans compte, avec ses favoris gardés dans son téléphone.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Accueil | Logo, recherche, bouton « Filtres » (circuit, main, nationalité, surface, statut, titres, tri) et liste « Populaires cette semaine ». Un cœur ajoute un joueur aux favoris. | Oui : j'ai ajouté les filtres et le tri, et le cœur remplace l'étoile de la maquette. | `index.html`, la page d'accueil |
| Profil d'un joueur | Identité, classement (N° x), à propos, carrière, statistiques, palmarès, derniers matchs, bouton favoris. | Oui : le grand bloc du haut montre le classement, pas le dernier match. Le prochain match n'existe pas (pas dans `data.json`). | `joueur.html`, en cliquant sur un joueur |
| Détail d'un match | Résultat, score, score set par set, puis tournoi, tour, date et surface. | Oui : la durée du match manque (pas dans `data.json`). | `match.html`, en cliquant sur un des derniers matchs d'un profil |
| Favoris | La même liste que l'accueil, avec seulement les joueurs favoris. Le bouton « Ajouter » ouvre un formulaire pour créer un joueur. | Oui : pas de cartes « dernier match / prochain match », et le formulaire est nouveau. | `favori.html`, onglet « Favoris » |

Liens utiles : [design/brief.md](design/brief.md) · [design/maquette-finale.html](design/maquette-finale.html)

## 3. Les cinq critères

Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant et noms des joueurs : 15 px ; pays et détails : 13 px ; titres de section et onglets : 11 px ; libellés des statistiques : 10 px. Sur un écran de 390 px, le texte « À propos » fait environ 40 à 55 caractères par ligne. | `joueur.html?id=belinda` |
| Navigation | L'accueil et les favoris ont leur onglet actif en jaune-vert. Un profil a un lien « Retour » vers l'accueil, et un match un lien « Retour au profil ». Le titre de l'onglet du navigateur contient le nom du joueur. | `index.html`, puis un joueur et un match |
| Retour visuel | Le cœur se remplit et devient jaune-vert au clic. Des blocs gris pulsent pendant le chargement. Un formulaire mal rempli affiche des erreurs en rouge. Les boutons s'enfoncent quand on appuie. | `index.html` et `favori.html`, bouton « Ajouter » |
| Cohérence | Les actions principales utilisent le même bouton jaune-vert. L'accueil et les favoris affichent la même ligne (numéro, initiales, nom, pays, cœur). Les titres de section ont tous le même style. | `index.html`, `favori.html`, `joueur.html` |
| Accessibilité visuelle | Contrastes calculés depuis le CSS : blanc sur fond 19,1:1 ; gris sur fond 6,4:1 ; gris sur carte 5,9:1 ; jaune-vert sur fond 14,5:1 ; rouge d'erreur sur carte 5,2:1. La couleur n'est pas le seul indice : victoire et défaite sont marquées « V » et « D », le cœur favori est rempli, et les erreurs sont écrites. | `joueur.html`, derniers matchs |
