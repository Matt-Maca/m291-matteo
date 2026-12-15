# Brief — Tennispedia

## Pitch

Tennispedia est une petite encyclopédie du tennis : on y trouve le classement, le palmarès et les derniers matchs des joueurs et joueuses des circuits ATP et WTA, légendes comprises. Elle est pensée pour les amateurs de tennis qui veulent une information rapide sur leur téléphone, sans compte à créer.

## Public

**Léa, 24 ans, étudiante.** Elle regarde le tennis à la télévision, surtout les tournois du Grand Chelem.
Elle utilise son téléphone, souvent en déplacement ou devant un match.
Elle veut vérifier en quelques secondes où en est un joueur : classement, titres, dernier résultat.
Elle ne veut pas créer de compte et se perd dans les sites de sport trop chargés.
Elle aime garder une liste de ses joueurs préférés pour les retrouver vite.

*(Persona à adapter : remplace-la par celle validée en cours de design.)*

## Écrans

- Écran 1 : Accueil (la liste des joueurs)
- Écran 2 : Profil d'un joueur
- Écran 3 : Détail d'un match

## Contenu de chaque écran

### Écran 1 — Accueil

- **On y voit :** le logo, une barre de recherche, le bouton « Filtres » et la liste des joueurs populaires de la semaine. Chaque ligne montre un numéro, les initiales du joueur, son nom, son pays et un cœur pour les favoris. Un message apparaît quand aucun joueur ne correspond.
- **On peut y faire :** chercher un joueur par son nom ou son pays, filtrer (circuit, main, nationalité, surface, statut, nombre de titres), trier (popularité, classement, titres, victoires, âge, nom), ajouter un joueur aux favoris, ouvrir un profil.
- **Bouton principal :** « Voir les joueurs » (dans la fenêtre des filtres, il affiche le nombre de résultats).

### Écran 2 — Profil d'un joueur

- **On y voit :** son identité (nom, pays, âge, main), son classement mondial, un résumé, ses statistiques de carrière (titres, finales, meilleur rang), sa surface fétiche et son pourcentage de victoires, son palmarès et ses derniers matchs avec le résultat (V ou D) et le score.
- **On peut y faire :** ajouter ou retirer le joueur de ses favoris, ouvrir un de ses derniers matchs, revenir à la liste.
- **Bouton principal :** « Ajouter aux favoris » (il devient « Dans mes favoris »).

### Écran 3 — Détail d'un match

- **On y voit :** le résultat (victoire ou défaite), le score final, les deux adversaires, le score set par set, puis le tournoi, le tour, la date et la surface.
- **On peut y faire :** lire le déroulé du match et revenir au profil du joueur.
- **Bouton principal :** « Retour au profil ».

## Ambiance visuelle

**Sobre, nocturne, sportive.** Comme le tableau d'affichage d'un stade éclairé le soir : un fond sombre, de grands chiffres bien lisibles et une seule couleur vive qui attire l'œil.

## Palette

- **Fond :** noir bleuté très sombre, avec des cartes un peu plus claires.
- **Texte :** blanc, et un gris clair pour les informations secondaires.
- **Accent :** jaune-vert vif, comme une balle de tennis (boutons, cœur des favoris, onglet actif).
- **Attention / erreur :** rouge orangé.

*(Couleurs en mots pour l'instant ; hex en s7-s9.)*

## Interdits

- Pas de Bootstrap, pas de React, pas de compte obligatoire pour consulter.
- Pas de publicité ni de fenêtre qui gêne la lecture.
- Pas de texte provisoire ni de données personnelles de vrais camarades.
