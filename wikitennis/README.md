# Tennispedia

Une petite encyclopédie du tennis pour les amateurs qui veulent savoir en quelques secondes où en est un joueur ou une joueuse : classement, palmarès et derniers matchs.

Site : **[À COMPLÉTER : adresse sur mediamatique.ch]**

## Écarts avec la maquette

- **Filtres et tri :** l'accueil a un bouton « Filtres » (circuit, main, nationalité, surface, statut, titres) et un tri. La maquette n'avait que la recherche. Je les ai ajoutés parce que la liste compte 37 joueurs.
- **Cœur au lieu de l'étoile :** le favori est un cœur, pour rester cohérent avec l'icône de l'onglet « Favoris ».
- **Profil :** le grand bloc du haut montre le classement, pas le dernier match. Le prochain match n'est pas affiché, car je n'ai pas cette donnée dans `data.json`.
- **Match :** la durée n'est pas affichée, pour la même raison.
- **Favoris :** la page reprend la liste de l'accueil, sans cartes « dernier match / prochain match ».
- **Version ordinateur :** à partir de 768 px, les onglets passent en barre du haut et la liste se met en grille.

## Ce que j'ai ajouté

### 1. Des favoris sans compte

- **Ce que c'est :** un cœur sur chaque joueur et une page « Favoris ». La liste est gardée dans le navigateur (`localStorage`).
- **Pourquoi c'est utile à Léa :** elle retrouve ses joueurs préférés en un tap, sans créer de compte.
- **Où le voir :** le cœur sur l'accueil et sur chaque profil, et l'onglet « Favoris ».

### 2. Ajouter un joueur absent de la liste

- **Ce que c'est :** un formulaire (bouton « Ajouter » sur la page Favoris) qui crée un joueur, l'ajoute à ses favoris et lui donne un profil. Les erreurs s'écrivent dans `#erreurs`.
- **Pourquoi c'est utile à Léa :** si le joueur qu'elle suit n'est pas dans mes 37 fiches, elle ne reste pas bloquée.
- **Où le voir :** `favori.html`, bouton « Ajouter » en haut à droite.

### Alternative écartée

Un compte pour synchroniser les favoris entre appareils. Léa ne veut pas créer de compte, et le brief l'interdit pour consulter le site.

## Micro-interactions

- **Le cœur :** il se remplit, devient jaune-vert et rebondit au clic. Il dit : « c'est noté, ce joueur est dans tes favoris ».
- **Une ligne de la liste :** le nom et l'avatar réagissent quand on appuie. Il dit : « j'ai senti ton doigt, j'ouvre le profil ».
- **La fenêtre des filtres et du formulaire :** elle s'ouvre en fondu avec un léger zoom. Il dit : « une fenêtre vient de s'ouvrir par-dessus la page ».
- **Le message d'erreur du formulaire :** il fait une petite secousse. Il dit : « ça n'a pas marché, lis le message ».
- **Le chargement :** des cartes grises pulsent. Il dit : « ça charge, patiente un instant ».

## Sources des icônes

- **Icônes de l'interface** (loupe, filtres, plus, cœur, flèche retour, trophée, etc.) : dessinées en SVG dans `app.js` et dans les pages HTML. **[À COMPLÉTER : d'où viennent ces tracés ? Si tu les as pris d'une bibliothèque comme Lucide ou Feather, écris son nom, son adresse et sa licence ; si tu les as dessinés toi-même, écris-le.]**
- **Polices** Barlow Condensed et Inter : Google Fonts, licence SIL Open Font License 1.1.
- **Images :** aucune. Les avatars sont les initiales des joueurs sur un fond de couleur.
- **Données** (`data.json`) : **[À COMPLÉTER : d'où viennent les classements et les résultats ?]**

## Journal IA

À remplir avec tes vrais prompts et tes vraies corrections.

### 1. Le formulaire

- **Prompt :** « tu peux me faire le formulaire » (formulaire validé en JS avec une zone `#erreurs`).
- **Ce que l'IA a donné :** une fenêtre « Ajouter un joueur » avec la validation et le stockage dans `localStorage`.
- **Ce que j'ai corrigé à la main :** **[À COMPLÉTER]**
- **Où dans le code :** `app.js`, partie « Formulaire Ajouter un joueur ».

### 2. Les wireframes

- **Prompt :** « tu peux me faire les wireframe ».
- **Ce que l'IA a donné :** quatre écrans en gris (accueil, favoris, profil, match).
- **Ce que j'ai corrigé à la main :** **[À COMPLÉTER]**
- **Où :** `design/wireframes/`

### 3. Le brief

- **Prompt :** remplir le modèle de brief pour mon application.
- **Ce que l'IA a donné :** `design/brief.md` avec un persona inventé (Léa).
- **Ce que j'ai corrigé à la main :** **[À COMPLÉTER : mon vrai persona]**
- **Où :** `design/brief.md`

## État du projet

- [x] Liste, recherche, filtres et tri chargés depuis `data.json`
- [x] Profil et détail d'un match
- [x] Favoris
- [x] Formulaire « Ajouter un joueur » validé en JS
- [ ] UX.md, parties 3 (mesures) à 5
- [ ] Test croisé et deux corrections (`TESTS.md`)
- [ ] Release
