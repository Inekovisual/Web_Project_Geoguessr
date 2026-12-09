// DONNEES DES JOUEURS

const joueurs = [

    {
        nom: "Nom 1",
        score: 2000
    },

    {
        nom: "Nom 2",
        score: 1900
    },

    {
        nom: "Nom 3",
        score: 1800
    },

    {
        nom: "Nom 4",
        score: 1700
    },

    {
        nom: "Nom 5",
        score: 1600
    },

    {
        nom: "Nom 6",
        score: 1500
    },

    {
        nom: "Nom 7",
        score: 1400
    },

    {
        nom: "Nom 8",
        score: 1300
    },

    {
        nom: "Nom 9",
        score: 1200
    },

    {
        nom: "Nom 10",
        score: 1100
    }

];


// DONNEES DU JOUEUR ACTUEL

const joueurActuel = {

    nom: "Nom 8",

    score: 1300
};


// DETAILS DES 10 STATIONS

const detailsStations = [

    {
        station: "Chatelet",
        distance: 0.2,
        points: 900
    },

    {
        station: "Bastille",
        distance: 0.5,
        points: 850
    },

    {
        station: "Republique",
        distance: 0.8,
        points: 900
    },

    {
        station: "Opera",
        distance: 1.2,
        points: 750
    },

    {
        station: "Nation",
        distance: 0.4,
        points: 850
    },

    {
        station: "Concorde",
        distance: 0.6,
        points: 900
    },

    {
        station: "Odeon",
        distance: 1.5,
        points: 800
    },

    {
        station: "Pigalle",
        distance: 0.3,
        points: 950
    },

    {
        station: "Louvre",
        distance: 0.7,
        points: 900
    },

    {
        station: "Gare de Lyon",
        distance: 0.1,
        points: 950
    }

];


// CLASSER LES JOUEURS

joueurs.sort(function(a, b) {

    return b.score - a.score;

});


// AFFICHER LES DETAILS DES STATIONS

function afficherDetailsStations() {

    const tableau = document.getElementById("station-details");

    // On vide le tableau
    tableau.textContent = "";

    // On parcourt les 10 stations
    for (let i = 0; i < detailsStations.length; i++) {

        const station = detailsStations[i];

        // Creation d'une nouvelle ligne
        const ligne = document.createElement("tr");

        // Creation des trois cellules
        const nom = document.createElement("td");

        const distance = document.createElement("td");

        const points = document.createElement("td");

        // Ajout des informations
        nom.textContent = station.station;

        distance.textContent = station.distance + " km";

        points.textContent = station.points;

        // Ajout des cellules a la ligne
        ligne.appendChild(nom);

        ligne.appendChild(distance);

        ligne.appendChild(points);

        // Ajout de la ligne au tableau
        tableau.appendChild(ligne);

    }

}


// AFFICHER LE CLASSEMENT GENERAL

function afficherClassement() {

    const tableau = document.getElementById("leaderboard");

    tableau.textContent = "";

    // On parcourt tous les joueurs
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

}


// AFFICHER LE MEILLEUR JOUEUR

function afficherMeilleurJoueur() {

    // Le premier joueur du tableau est le meilleur
    const meilleur = joueurs[0];

    const zone = document.getElementById("best-player");

    zone.textContent = "";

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


// AFFICHER LE RESULTAT PERSONNEL
function afficherResultatPersonnel() {

    const nom = document.getElementById("player-name");

    const score = document.getElementById("player-score");

    const rang = document.getElementById("player-rank");

    const reussite = document.getElementById("player-accuracy");

    // Afficher le nom et le score
    nom.textContent = joueurActuel.nom;

    score.textContent = joueurActuel.score;

    // Chercher la position du joueur dans le classement
    const position = joueurs.findIndex(function(joueur) {

        return joueur.nom === joueurActuel.nom;

    });

    if (position !== -1) {

        rang.textContent = "#" + (position + 1);

    } else {

        rang.textContent = "Non classe";

    }

    // Calculer le pourcentage de bonnes reponses
    const pourcentage = 88;

    reussite.textContent = pourcentage + "%";

}


// GESTION DES BOUTONS

const boutonAccueil = document.getElementById("home-button");

const boutonRejouer = document.getElementById("replay-button");


boutonAccueil.addEventListener("click", function() {

    alert("La page d'accueil est indisponible pour le moment.");

});


boutonRejouer.addEventListener("click", function() {

    alert("La fonction pour recommencer une partie est indisponible pour le moment.");

});


// AFFICHAGE DE LA PAGE

afficherDetailsStations();

afficherClassement();

afficherMeilleurJoueur();

afficherResultatPersonnel();
