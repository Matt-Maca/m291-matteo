# Tests

## 1. Mon plan de test

À faire sur l'adresse de mon site, en navigation privée. La colonne « Résultat obtenu » se remplit après le test : on y écrit ce qu'on voit.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : chercher un joueur qui existe | Accueil, écrire « alcaraz » dans la recherche | Une seule ligne : Carlos Alcaraz. Le compteur affiche « 1 joueur ». | | |
| 2 | Cas vide : aucun résultat | Accueil, écrire « zzzz » dans la recherche | Le message « Aucun joueur ne correspond à votre recherche ou à vos filtres. » s'affiche. | | |
| 3 | Cas vide : formulaire vide | Favoris, « Ajouter », puis « Ajouter » sans rien remplir | Cinq erreurs écrites dans la zone `#erreurs` (nom, nationalité, âge, circuit, main), sans fenêtre `alert`. | | |
| 4 | Limite : juste en dessous de la règle de l'âge | Formulaire rempli correctement, âge « 13 » | L'erreur « L'âge doit être compris entre 14 et 60 ans. » s'affiche et rien n'est ajouté. | | |
| 5 | Limite : juste à la limite | Même formulaire avec le nom « Test Limite », âge « 14 » | Le joueur est ajouté aux favoris et la fenêtre se ferme. | | |
| 6 | Saisie bizarre : majuscules, accent et espace | Accueil, écrire « ALCARÁZ » suivi d'un espace dans la recherche | Une seule ligne : Carlos Alcaraz. | | |

Après le cas 5, supprimer « Test Limite » depuis son profil (bouton « Supprimer ce joueur »).

## 2. Test croisé reçu

- **Camarade :** **[Flavio Giannattasio]**
- **Date :** **[24.11.2026]**
- **Tâche :** Vérifier où en est un joueur : trouver son classement et son dernier match, puis l'ajouter à ses favoris.
- **Observations :** **[Site facile à comprendre car pas trop d'infos]**
- **Réussite :** **[A réussi à naviguer sans aucune aide]**

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| **[Formulaire ajout]** | | **[298fda1a92af67ba070a08511a05d19eb87cdcb2]** |

