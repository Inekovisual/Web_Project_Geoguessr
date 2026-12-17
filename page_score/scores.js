
// 1. RECUPERER LES RESULTATS DE LA PARTIE

// Recuperer les resultats de la derniere partie
const resultatPartie = JSON.parse(
    localStorage.getItem("resultatMetroGuessr")
);


// Recuperer le classement enregistre
const classementEnregistre = JSON.parse(
    localStorage.getItem("classementMetroGuessr")
) || [];


// Verifier si une partie a ete enregistree
const partieDisponible = resultatPartie !== null;


// =========================================
// 2. PREPARER LES DONNEES A AFFICHER

let joueurActuel;

let detailsStations;

let joueurs;


if (partieDisponible) {

    // Informations du joueur actuel
    joueurActuel = {

        nom: resultatPartie.nom,

        score: resultatPartie.score,

        precision: resultatPartie.precision

    };


    // Details des 10 manches
    detailsStations = resultatPartie.details;


    // Classement general
    joueurs = classementEnregistre;

} else {

    // Valeurs par defaut si aucune partie n'existe
    joueurActuel = {

        nom: "Aucune partie",

        score: 0,

        precision: 0

    };

    detailsStations = [];

    joueurs = [];

}


// =========================================
// 3. CLASSER LES JOUEURS

joueurs.sort(function(a, b) {

    return b.score - a.score;

});


// =========================================
// 4. AFFICHER LES DETAILS DES STATIONS

function afficherDetailsStations() {

    const tableau = document.getElementById("station-details");

    tableau.textContent = "";


    // Parcourir les resultats des manches
    for (let i = 0; i < detailsStations.length; i++) {

        const station = detailsStations[i];

        const ligne = document.createElement("tr");

        const nom = document.createElement("td");

        const distance = document.createElement("td");

        const points = document.createElement("td");


        // Afficher le nom de la station
        nom.textContent = station.station;


        // Afficher la distance
        if (station.sansReponse) {

            distance.textContent = "Sans réponse";

        } else {

            distance.textContent = station.distance + " km";

        }


        // Afficher les points
        points.textContent = station.points;


        ligne.appendChild(nom);

        ligne.appendChild(distance);

        ligne.appendChild(points);

        tableau.appendChild(ligne);

    }

}


// =========================================
// 5. AFFICHER LE CLASSEMENT GENERAL

function afficherClassement() {

    const tableau = document.getElementById("leaderboard");

    tableau.textContent = "";


    // Parcourir les joueurs
    for (let i = 0; i < joueurs.length; i++) {

        const joueur = joueurs[i];

        const ligne = document.createElement("tr");

        const rang = document.createElement("td");

        const nom = document.createElement("td");

        const score = document.createElement("td");


        rang.textContent = i + 1;

        nom.textContent = joueur.nom;

        score.textContent = joueur.score;


        ligne.appendChild(rang);

        ligne.appendChild(nom);

        ligne.appendChild(score);

        tableau.appendChild(ligne);

    }


    // Message si le classement est vide
    if (joueurs.length === 0) {

        const ligne = document.createElement("tr");

        const cellule = document.createElement("td");

        cellule.colSpan = 3;

        cellule.textContent = "Aucun joueur pour le moment";

        ligne.appendChild(cellule);

        tableau.appendChild(ligne);

    }

}


// =========================================
// 6. AFFICHER LE MEILLEUR JOUEUR

function afficherMeilleurJoueur() {

    const zone = document.getElementById("best-player");

    zone.textContent = "";


    // Verifier si le classement contient un joueur
    if (joueurs.length === 0) {

        zone.textContent = "Aucun joueur pour le moment";

        return;

    }


    const meilleur = joueurs[0];


    const contenu = document.createElement("div");

    contenu.className = "best-player-content";


    const medaille = document.createElement("p");

    medaille.className = "best-medal";

    medaille.textContent = "🏆";


    const nom = document.createElement("p");

    nom.className = "best-name";

    nom.textContent = meilleur.nom;


    const score = document.createElement("p");

    score.className = "best-score";

    score.textContent = meilleur.score + " POINTS";


    contenu.appendChild(medaille);

    contenu.appendChild(nom);

    contenu.appendChild(score);

    zone.appendChild(contenu);

}


// =========================================
// 7. AFFICHER LE RESULTAT PERSONNEL

function afficherResultatPersonnel() {

    const nom = document.getElementById("player-name");

    const score = document.getElementById("player-score");

    const rang = document.getElementById("player-rank");

    const reussite = document.getElementById("player-accuracy");


    // Afficher le nom et le score
    nom.textContent = joueurActuel.nom;

    score.textContent = joueurActuel.score;

    reussite.textContent = joueurActuel.precision + "%";


    // Chercher le joueur dans le classement
    const position = joueurs.findIndex(function(joueur) {

        return joueur.nom === joueurActuel.nom
            && joueur.score === joueurActuel.score;

    });


    if (position !== -1) {

        rang.textContent = "#" + (position + 1);

    } else {

        rang.textContent = "Non classé";

    }

}


// =========================================
// 8. GESTION DES BOUTONS

const boutonAccueil = document.getElementById("home-button");

const boutonRejouer = document.getElementById("replay-button");


boutonAccueil.addEventListener("click", function() {

    window.location.href = "../page_d'accueil/index.html";
});


boutonRejouer.addEventListener("click", function() {

    window.location.href = "jeu.html";

});


// =========================================
// 9. AFFICHER LES INFORMATIONS

afficherDetailsStations();

afficherClassement();

afficherMeilleurJoueur();

afficherResultatPersonnel();
