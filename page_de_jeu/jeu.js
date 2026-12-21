// Clé API IDF Mobilités
const MYAPIKEY = "";

// SELECTION DES 10 STATIONS

// Copier le tableau des stations
const stationsMelangees = [...stations];

// Melanger les stations
stationsMelangees.sort(function() {
    return Math.random() - 0.5;
});

// Recuperer les reglages choisis sur la page d'accueil
const nombreManchesChoisi = Number(
    localStorage.getItem("nombreManchesMetroGuessr")
) || 5;

// Recuperer les stations aleatoirement, sans doublons
const stationsPartie = stationsMelangees.slice(0, nombreManchesChoisi);

// Recuperer la difficulte choisie
const difficulteChoisie = localStorage.getItem("difficulteMetroGuessr") || "facile";

// Definir le temps selon la difficulte
let tempsParManche = 40;

if (difficulteChoisie === "intermediaire") {
    tempsParManche = 30;
}

if (difficulteChoisie === "difficile") {
    tempsParManche = 20;
}


// VARIABLES DU JEU

// Numero de la manche actuelle
let numeroManche = 0;

// Station a deviner
let stationActuelle = stationsPartie[numeroManche];

// Position choisie par le joueur
let positionJoueur = null;

// Marqueur du joueur
let marqueurJoueur = null;

// Marqueur de la vraie station
let marqueurStation = null;

// Ligne entre les deux positions
let ligneDistance = null;

// Temps restant
let tempsRestant = tempsParManche;

// Identifiant du compte a rebours
let intervalleTemps = null;

// Indique si la manche est terminee
let mancheValidee = false;

// Indique si la partie est terminee
let partieTerminee = false;

// Tableau qui contiendra les resultats des 10 manches
const resultatsManches = [];


// RECUPERER LES ELEMENTS HTML

const photoContainer = document.getElementById("photo-container");

const mapContainer = document.getElementById("map-container");

const photoStation = document.getElementById("station-photo");

const boutonCarte = document.getElementById("toggle-view");

const boutonQuitter = document.getElementById("quit-game");

const boutonValider = document.getElementById("validate-button");

const numeroMancheHTML = document.getElementById("round-number");

const chronometreHTML = document.getElementById("timer");

const resultatMancheHTML = document.getElementById("round-result");

const distanceHTML = document.getElementById("distance-result");

const etaHTML = document.getElementById("eta-result");

const scoreHTML = document.getElementById("score-result");


// CREER LA CARTE LEAFLET

const carte = L.map("map").setView([48.8566, 2.3522], 12);


// Ajouter le fond de carte OpenStreetMap
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

}).addTo(carte);


// AFFICHER LA STATION

function afficherStation() {

    stationActuelle = stationsPartie[numeroManche];

    // Afficher la photo
    photoStation.src = stationActuelle.photoInterieur;

    photoStation.alt = "Photo de la station " + stationActuelle.nom;

    // Afficher le numero de la manche
    numeroMancheHTML.textContent = "MANCHE " + (numeroManche + 1) + " / " + nombreManchesChoisi;

}


// GESTION DU MARQUEUR DU JOUEUR

carte.on("click", function(e) {

    // Ne rien faire si la manche est terminee
    if (mancheValidee) {
        return;
    }

    // Recuperer les coordonnees du clic
    positionJoueur = e.latlng;

    // Supprimer l'ancien marqueur s'il existe
    if (marqueurJoueur !== null) {

        carte.removeLayer(marqueurJoueur);

    }

    // Creer le nouveau marqueur
    marqueurJoueur = L.marker(positionJoueur, {

        draggable: true

    }).addTo(carte);


    // Actualiser la position apres deplacement
    marqueurJoueur.on("dragend", function(e) {

        positionJoueur = e.target.getLatLng();

    });

});


// PASSER DE LA PHOTO A LA CARTE

boutonCarte.addEventListener("click", function() {

    if (mapContainer.classList.contains("hidden")) {

        // Afficher la carte
        photoContainer.classList.add("hidden");

        mapContainer.classList.remove("hidden");

        boutonCarte.textContent = "PHOTO";

        // Actualiser les dimensions de Leaflet
        setTimeout(function() {

            carte.invalidateSize();

        }, 100);

    } else {

        // Afficher la photo
        mapContainer.classList.add("hidden");

        photoContainer.classList.remove("hidden");

        boutonCarte.textContent = "CARTE";

    }

});


// COMPTE A REBOURS

function demarrerChronometre() {

    // Remettre le temps a 30 secondes
    tempsRestant = tempsParManche;

    afficherTemps();

    // Arreter un eventuel ancien compte a rebours
    clearInterval(intervalleTemps);

    // Diminuer le temps chaque seconde
    intervalleTemps = setInterval(function() {

        tempsRestant--;

        afficherTemps();

        // Si le temps est ecoule
        if (tempsRestant <= 0) {

            clearInterval(intervalleTemps);

            // Valider automatiquement la manche
            validerManche();

        }

    }, 1000);

}


// Afficher le temps sous la forme 00:30
function afficherTemps() {

    const secondes = String(tempsRestant).padStart(2, "0");

    chronometreHTML.textContent = "00:" + secondes;

}


// CALCULER LA DISTANCE : FORMULE DE HAVERSINE

function calculerDistance(lat1, lon1, lat2, lon2) {

    // Convertir les degres en radians
    const rad = Math.PI / 180;

    const latitude1 = lat1 * rad;

    const latitude2 = lat2 * rad;

    const differenceLatitude = (lat2 - lat1) * rad;

    const differenceLongitude = (lon2 - lon1) * rad;


    // Formule de Haversine
    const a =
        Math.sin(differenceLatitude / 2) ** 2
        +
        Math.cos(latitude1)
        * Math.cos(latitude2)
        * Math.sin(differenceLongitude / 2) ** 2;


    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));


    // Rayon moyen de la Terre en kilometres
    const rayonTerre = 6371;


    // Distance finale en kilometres
    return rayonTerre * c;

}

// CALCULER LA DISTANCE : TRAJET + PERTURBATIONS

async function calculerTrajet(lat1, lon1, lat2, lon2) {
    if (lat2 == null || lon2 == null) return;

    try {
        // Requête API pour obtenir le trajet optimal entre 2 coordonnées
        // Documentation : https://prim.iledefrance-mobilites.fr/fr/apis/idfm-navitia-general-v2
        // Playground : https://prim.iledefrance-mobilites.fr/playground/index.html
        const response = await fetch(`https://prim.iledefrance-mobilites.fr/marketplace/v2/navitia/journeys?from=${lon1}%3B${lat1}&to=${lon2}%3B${lat2}`,
            {
                headers: {
                    "apiKey": MYAPIKEY
                }
            }
        );

        if (!response.ok) {
            throw new Error(`Erreur API trajet : ${response.status}`);
        }

        const data = await response.json();
        // On utilise le meilleur trajet
        const trajet = data.journeys[0];
        const duree = trajet.duration;
        const lignes = [];

        etaHTML.innerHTML = "<p>Durée du trajet : " + Math.round(duree / 3600) + " heures " + Math.round((duree % 3600) / 60) + " minutes</p>";


        // Dessiner toutes les correspondance/transferts sur la carte
        trajet.sections.forEach(moyen => {
            // S'il n'y a pas de déplacement (donc pas de coordonnées geojson)
            if (moyen.type === "waiting") return;

            // Inverser l'ordre des coordonnées geojson (longitude,latitude) pour l'adapter à notre carte Leaflet (latitude,longitude)
            // On utilise donc map qui renvoie un nouveau array transformé
            const latlngs = moyen.geojson.coordinates.map(coord => [
                coord[1],
                coord[0]
            ]);

            // à pied
            if (!moyen.display_informations) {
                L.polyline(latlngs, {
                    color: 'black',
                    weight: 3,
                    dashArray: '5, 10'

                }).addTo(carte);
            } else { // par transport commun
                L.polyline(latlngs, {
                    color: '#'+ moyen.display_informations.color,
                    weight: 8
                }).addTo(carte);

                // dessiner les arrêts
                moyen.stop_date_times?.forEach(stop => {
                    L.circle([stop.stop_point.coord.lat,stop.stop_point.coord.lon],
                    {
                        radius: 20,
                        fillColor: 'white',
                        fillOpacity: 1,
                        color: '#'+ moyen.display_informations.color,
                        weight: 2
                    }).addTo(carte);
                })

                // récupérer la ligne
                const lineLink = moyen.links?.find(link => link.type === "line");
                if (lineLink) lignes.push(lineLink.id);
            }
        });

        // Requête API pour obtenir les perturbations d'une ligne
        const perturbations = await Promise.all(
            lignes.map(async ligne => {
                const response = await fetch(
                    `https://prim.iledefrance-mobilites.fr/marketplace/v2/navitia/line_reports/lines/${encodeURIComponent(ligne)}/line_reports?`,
                    {
                        headers: {
                            "apiKey": MYAPIKEY
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Erreur API perturbations (${ligne}) : ${response.status}`
                    );
                }

                const data = await response.json();
                // Récuperer seulement le première message de la première perturbation
                const nom = data.line_reports[0].line.name;
                const message = data.disruptions[0].messages[0].text;

                return {
                    ligne: nom,
                    message: message
                };

            })
        );

        etaHTML.innerHTML += "<p>Perturbations sur le trajet :</p>";
        etaHTML.innerHTML += "<ul>";
        perturbations.forEach(p => etaHTML.innerHTML += "<li>Ligne " + p.ligne + " : " + p.message + "</li>" );
        etaHTML.innerHTML += "</ul>";

    } catch (error) {
        console.error("Erreur lors du calcul du trajet :", error);
    }
}

// CALCULER LE SCORE

function calculerScore(distance) {

    const score = 1000 * Math.exp(-distance / 5);

    return Math.round(score);

}


// VALIDER UNE MANCHE

function validerManche() {

    // Eviter de valider plusieurs fois la meme manche
    if (mancheValidee) {
        return;
    }

    // Arreter le chronometre
    clearInterval(intervalleTemps);

    // Bloquer les interactions pour cette manche
    mancheValidee = true;


    // Recuperer les coordonnees de la station
    const latitudeStation = stationActuelle.latitude;

    const longitudeStation = stationActuelle.longitude;


    let distance;

    let score;


    // Verifier si le joueur a place un point
    if (positionJoueur !== null) {

        // Calculer la distance entre les deux positions
        distance = calculerDistance(
            positionJoueur.lat,
            positionJoueur.lng,
            latitudeStation,
            longitudeStation
        );

        // Calculer le score
        score = calculerScore(distance);

        calculerTrajet(positionJoueur.lat, positionJoueur.lng, latitudeStation,longitudeStation);

    } else {

        // Aucune reponse : penalite de 30 km pour la precision
        distance = 30;

        // Aucune reponse : aucun point
        score = 0;

    }


    // Arrondir la distance a deux decimales
    distance = Math.round(distance * 100) / 100;


    // Afficher le vrai emplacement de la station
    marqueurStation = L.marker([
        latitudeStation,
        longitudeStation
    ]).addTo(carte);


    // Ajouter une ligne entre les deux positions si le joueur a repondu
    if (positionJoueur !== null) {

        ligneDistance = L.polyline([

            [positionJoueur.lat, positionJoueur.lng],

            [latitudeStation, longitudeStation]

        ], {

            color: "#E53935",

            weight: 4,

            dashArray: "10, 10"

        }).addTo(carte);


        // Adapter le zoom pour voir les deux points
        carte.fitBounds(ligneDistance.getBounds(), {

            padding: [50, 50]

        });

    } else {

        // Si aucune reponse, centrer la carte sur la vraie station
        carte.setView([
            latitudeStation,
            longitudeStation
        ], 14);

    }


    // Forcer l'affichage de la carte apres validation
    photoContainer.classList.add("hidden");

    mapContainer.classList.remove("hidden");

    boutonCarte.textContent = "PHOTO";

    setTimeout(function() {

        carte.invalidateSize();

        if (ligneDistance !== null) {

            carte.fitBounds(ligneDistance.getBounds(), {
                padding: [50, 50]
            });

        }

    }, 100);


    // Afficher la distance et le score
    resultatMancheHTML.classList.remove("hidden");

    if (positionJoueur !== null) {

        distanceHTML.textContent = "Distance : " + distance + " km";

    } else {

        etaHTML.textContent = "Aucun trajet"

        distanceHTML.textContent = "Aucune reponse - penalite de 30 km";

    }

    scoreHTML.textContent = "Score : " + score + " points";

    //Afficher l'anecdote
    document.getElementById("round-anecdote").textContent = stationsPartie[numeroManche].anecdote;


    // Enregistrer le resultat de la manche
    resultatsManches.push({

        station: stationActuelle.nom,

        distance: distance,

        points: score,

        sansReponse: positionJoueur === null

    });


    // Modifier le bouton de validation
    if (numeroManche < nombreManchesChoisi - 1) {

        boutonValider.textContent = "MANCHE SUIVANTE";

    } else {

        boutonValider.textContent = "VOIR LES SCORES";

    }

}


// PASSER A LA MANCHE SUIVANTE

function mancheSuivante() {

    // Si toutes les manches sont terminees
    if (numeroManche >= nombreManchesChoisi - 1) {

        terminerPartie();

        return;

    }


    // Passer a la manche suivante
    numeroManche++;


    // Recuperer la nouvelle station
    stationActuelle = stationsPartie[numeroManche];


    // Reinitialiser les variables
    positionJoueur = null;

    mancheValidee = false;

    marqueurJoueur = null;

    marqueurStation = null;

    ligneDistance = null;


    // Supprimer les anciens marqueurs et la ligne
    carte.eachLayer(function(layer) {

        if (layer instanceof L.Marker || layer instanceof L.Polyline) {

            carte.removeLayer(layer);

        }

    });


    // Masquer les resultats
    resultatMancheHTML.classList.add("hidden");


    // Revenir a la photo
    mapContainer.classList.add("hidden");

    photoContainer.classList.remove("hidden");

    boutonCarte.textContent = "CARTE";


    // Remettre le bouton de validation
    boutonValider.textContent = "VALIDER";


    // Recentrer la carte sur Paris
    carte.setView([48.8566, 2.3522], 12);


    // Afficher la nouvelle station
    afficherStation();


    // Demarrer un nouveau chronometre
    demarrerChronometre();

}


// TERMINER LA PARTIE

function terminerPartie() {

    // Eviter de terminer plusieurs fois
    if (partieTerminee) {
        return;
    }

    partieTerminee = true;

    clearInterval(intervalleTemps);


    // Calculer le score total
    let scoreTotal = 0;

    for (let i = 0; i < resultatsManches.length; i++) {

        scoreTotal += resultatsManches[i].points;

    }


    // Calculer la distance moyenne
    let sommeDistances = 0;

    for (let i = 0; i < resultatsManches.length; i++) {

        sommeDistances += resultatsManches[i].distance;

    }

    const distanceMoyenne = sommeDistances / resultatsManches.length;


    // Convertir la distance moyenne en pourcentage
    let precision = 100 - (distanceMoyenne * 100 / 10);


    // Ne pas descendre sous 0 %
    precision = Math.max(0, precision);


    // Arrondir les resultats
    const moyenneArrondie = Math.round(distanceMoyenne * 100) / 100;

    const precisionArrondie = Math.round(precision);


    // Recuperer le pseudo du joueur
    const nomJoueur = localStorage.getItem("pseudoMetroGuessr") || "Joueur";


    // Creer l'objet qui contient tous les resultats
    const resultatPartie = {

        nom: nomJoueur,

        score: scoreTotal,

        distanceMoyenne: moyenneArrondie,

        precision: precisionArrondie,

        details: resultatsManches

    };


    // Enregistrer les resultats dans le navigateur
    localStorage.setItem(
        "resultatMetroGuessr",
        JSON.stringify(resultatPartie)
    );

    // Recuperer le classement deja enregistre
    const classement = JSON.parse(
        localStorage.getItem("classementMetroGuessr")
    ) || [];


    // Ajouter le resultat de cette partie
    classement.push({

        nom: nomJoueur,

        score: scoreTotal

    });


    // Classer les joueurs du meilleur au moins bon
    classement.sort(function(a, b) {

        return b.score - a.score;

    });


    // Enregistrer le nouveau classement
    localStorage.setItem(
        "classementMetroGuessr",
        JSON.stringify(classement)
    );


    // Aller vers la page des scores
    window.location.href = "../page_score/scores.html";
}


// GESTION DU BOUTON VALIDER

boutonValider.addEventListener("click", function() {

    // Si la manche n'est pas encore validee
    if (!mancheValidee) {

        validerManche();

    } else {

        // Sinon, passer a la suite
        mancheSuivante();

    }

});


// BOUTON POUR QUITTER LA PARTIE

boutonQuitter.addEventListener("click", function() {

    // Demander confirmation avant de quitter
    const confirmation = confirm(
        "Voulez-vous vraiment quitter la partie ? Votre progression sera perdue."
    );

    if (confirmation) {

        window.location.href = "../page_d'accueil/index.html";
    }

});


// LANCER LA PREMIERE MANCHE

afficherStation();

demarrerChronometre();