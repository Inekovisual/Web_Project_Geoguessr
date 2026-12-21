# Web_Project_Geoguessr

## 1. Présentation du projet

Métro Guessr est un jeu web inspiré du principe de GeoGuessr. Le joueur doit retrouver l'emplacement de stations du métro parisien à partir de photographies. À chaque manche, il observe une photographie, choisit un emplacement sur une carte et valide sa réponse. Le jeu calcule ensuite la distance entre sa proposition et la position réelle de la station, puis lui attribue un score.

Le joueur peut personnaliser sa partie en choisissant un pseudonyme, un nombre de manches et un niveau de difficulté. À la fin de la partie, une page présente ses résultats détaillés ainsi qu'un classement des joueurs enregistrés dans le navigateur.

## 2. Architecture et organisation des fichiers

Le site est composé de trois pages HTML :

- `page_d'accueil/index.html` : présentation du jeu et choix des paramètres de la partie ;
- `page_de_jeu/jeu.html` : affichage des photographies, de la carte, du chronomètre et des résultats de chaque manche ;
- `page_score/scores.html` : affichage du score final, du détail des manches et du classement.

Chaque page possède son propre fichier CSS et son propre fichier JavaScript. Cette séparation permet de distinguer la structure HTML, la mise en forme et le fonctionnement interactif du site.

Les informations relatives aux stations sont regroupées dans un fichier commun `stations.js`. Chaque station est représentée par un objet contenant notamment son nom, ses lignes de métro, ses coordonnées géographiques, le chemin de sa photographie et une anecdote. Ce choix évite de disperser ces informations dans le code du jeu et facilite l'ajout ou la modification de stations.

Le dossier `images` rassemble les photographies utilisées pendant les parties.

## 3. Choix techniques

### Utilisation de Leaflet et OpenStreetMap

Le jeu repose sur une carte interactive : le joueur doit pouvoir sélectionner une position, déplacer son marqueur et visualiser la position réelle de la station après validation.

Nous avons choisi Leaflet pour gérer ces interactions cartographiques. Cette bibliothèque JavaScript permet notamment d'afficher une carte, de gérer les clics, de placer des marqueurs et de tracer des lignes entre deux points géographiques. Elle évite d'avoir à développer nous-mêmes ces fonctionnalités.

Le fond cartographique est fourni par OpenStreetMap. 

### Calcul de la distance et du score

La distance entre la position proposée par le joueur et celle de la station est calculée en JavaScript avec la formule de Haversine. Cette formule permet d'estimer la distance entre deux points à partir de leurs latitudes et longitudes, en tenant compte de la courbure terrestre.

Le score est ensuite calculé à partir de cette distance : plus le joueur est proche de la station, plus il obtient de points. La formule utilisée est :

`score = 1000 × exp(-distance / 5)`

En l'absence de réponse, le joueur reçoit zéro point.

### Conservation des données

Les paramètres choisis sur la page d'accueil, les résultats de la partie et le classement sont conservés avec `localStorage`. Ce mécanisme de stockage du navigateur permet de garder ces informations lors du passage d'une page à l'autre, sans mettre en place de serveur.

Le classement est donc propre au navigateur utilisé : il ne constitue pas un classement partagé entre tous les joueurs.

## 4. Utilisation de l'API Île-de-France Mobilités

Le projet utilise l'API Île-de-France Mobilités, et plus précisément le service Navitia, pour rechercher un itinéraire entre la position choisie par le joueur et la station à retrouver.

Lorsqu'une manche est validée et qu'un emplacement a été choisi, le JavaScript envoie une requête HTTP avec `fetch`. Les coordonnées de départ et d'arrivée sont transmises à l'API. La requête demande un itinéraire et utilise une clé d'accès dans son en-tête HTTP.

La réponse est récupérée au format JSON. Le programme utilise notamment la durée du trajet et les différentes sections de l'itinéraire. Ces informations sont ensuite affichées dans la page et représentées sur la carte à l'aide de tracés et de marqueurs.

Cette requête permet donc d'injecter des données provenant d'un service externe dans la page du jeu.

## 5. Sémantique HTML, accessibilité et affichage responsive

Les pages utilisent des balises HTML sémantiques pour organiser leur contenu : `main` pour le contenu principal, `header` pour les en-têtes, `section` pour les différentes parties et `footer` pour les commandes situées en bas de page.

Les titres sont hiérarchisés avec des balises `h1` et `h2`. Le champ de saisie du pseudonyme est associé à une balise `label`. Les résultats et le classement sont présentés sous forme de tableaux HTML, avec des en-têtes de colonnes.

Les photographies possèdent un texte alternatif (`alt`) afin de fournir une description lorsque l'image ne peut pas être affichée ou lorsqu'elle est consultée avec une technologie d'assistance.

Les feuilles de style utilisent des media queries pour adapter la disposition des éléments aux différentes tailles d'écran, notamment sur tablette et téléphone. Les boutons et les zones de contenu sont également mis en forme pour conserver une présentation cohérente entre les pages.