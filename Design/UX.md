# UX

## 1. Pour qui, pour quoi

- **Persona :** Lina, 17 ans, apprentie employée de commerce qui joue au tennis en club : les sites de sport pleins de pubs, où le score est caché, la gênent. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Je cherche une joueuse, je regarde son dernier résultat et je l'ajoute à mes favoris. » · [design/user-flow.md](design/user-flow.md)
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

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant et noms : 15 px ; pays et détails : 13 px ; titres de section et onglets : 11 px ; libellés des statistiques : 10 px. Le paragraphe « À propos » fait environ 40 à 55 caractères par ligne sur un écran de 390 px. | `joueur.html?id=belinda` |
| Navigation | Les onglets « Accueil » et « Favoris » sont toujours visibles et l'onglet actif est en jaune-vert. Sur un profil ou un match, un bouton « Retour » (ou « Retour au profil ») ramène en arrière. Le titre de l'onglet du navigateur contient le nom du joueur. | `joueur.html?id=carlos` |
| Retour visuel | Le cœur change de couleur et se remplit au clic. L'écran montre des cartes grises qui pulsent pendant le chargement. Un message rouge apparaît dans le formulaire quand une saisie est fausse. La fenêtre des filtres s'ouvre en fondu. (Voir les lignes « Il dit » du README.) | `favori.html`, bouton « Ajouter » puis envoi du formulaire vide |
| Cohérence | Le même bouton principal jaune-vert sert pour « Ajouter aux favoris » (profil) et « Voir les joueurs » / « Ajouter » (fenêtres). La même ligne « avatar, nom, pays, cœur » sert sur l'accueil et sur les favoris. Les titres sont en majuscules dans la même police condensée. | `joueur.html` et `favori.html` |
| Accessibilité visuelle | Contrastes calculés à partir des couleurs du CSS (à confirmer dans WebAIM) : texte blanc sur fond 19,1:1 ; texte gris secondaire sur fond 6,4:1 et sur carte 5,9:1 ; accent jaune-vert sur fond 14,5:1 ; texte foncé sur bouton jaune-vert 14,5:1 ; rouge d'erreur sur carte 5,2:1. L'information ne passe pas par la couleur seule : un match est marqué « V » ou « D » en toutes lettres, un favori porte le texte « Dans mes favoris », et une erreur est écrite. | `joueur.html`, liste des derniers matchs |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** **[À COMPLÉTER]** un fait vu pendant le test croisé, par exemple « Camille a cherché le bouton pour ajouter un favori pendant 20 secondes ». · `TESTS.md`, partie 2
- **Ce que j'ai changé :** **[À COMPLÉTER]** un seul changement, tiré de ce fait.
- **Commit :** **[À COMPLÉTER]** adresse du commit sur GitHub (elle finit par `/commit/` et le hash).
- **Avant / après :** **[À COMPLÉTER]** une phrase ou une capture dans `design/iteration/`.

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** la navigation vers le résultat. Sur le profil, les « Derniers matchs » sont tout en bas, après le classement, le bouton favoris, le texte « À propos », la carrière, les statistiques et le palmarès. Sur téléphone, Lina doit faire défiler toute la page, alors qu'un score caché en bas la fait fermer l'onglet.
- **Ce que je changerais avec une semaine de plus :** afficher le dernier match tout en haut du profil, ajouter le « prochain match » dans `data.json` et agrandir les textes de 10 et 11 px.

