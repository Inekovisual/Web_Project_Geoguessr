// RECUPERER LES ELEMENTS HTML

const ecranAccueil = document.getElementById("ecran-accueil");
const ecranReglages = document.getElementById("ecran-reglages");

const boutonDecouvrir = document.getElementById("bouton-decouvrir");
const boutonLancer = document.getElementById("bouton-lancer");

const indicateur1 = document.getElementById("indicateur-1");
const indicateur2 = document.getElementById("indicateur-2");


// VALEURS PAR DEFAUT

let nombreManches = 5;
let difficulte = "facile";


// PASSER AU DEUXIEME ECRAN

boutonDecouvrir.addEventListener("click", function() {

    ecranAccueil.classList.remove("actif");
    ecranReglages.classList.add("actif");

    indicateur1.classList.remove("actif-indicateur");
    indicateur2.classList.add("actif-indicateur");

});


// GERER LE CHOIX DU NOMBRE DE MANCHES

const boutonsManches = document.querySelectorAll("#choix-manches .option");

boutonsManches.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Enregistrer le nombre choisi
        nombreManches = Number(bouton.dataset.valeur);

        // Enlever la sélection des autres boutons
        boutonsManches.forEach(function(autreBouton) {
            autreBouton.classList.remove("selectionnee");
        });

        // Mettre le bouton cliqué en bleu
        bouton.classList.add("selectionnee");

    });

});


// GERER LE CHOIX DE LA DIFFICULTE

const boutonsDifficulte = document.querySelectorAll("#choix-difficulte .option");

boutonsDifficulte.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Enregistrer la difficulté choisie
        difficulte = bouton.dataset.valeur;

        // Enlever la sélection des autres boutons
        boutonsDifficulte.forEach(function(autreBouton) {
            autreBouton.classList.remove("selectionnee");
        });

        // Mettre le bouton cliqué en bleu
        bouton.classList.add("selectionnee");

    });

});


// LANCER LA PARTIE

boutonLancer.addEventListener("click", function() {

    // Recuperer le pseudo saisi
    const champPseudo = document.getElementById("pseudo-joueur");
    const pseudo = champPseudo.value.trim();

    // Verifier que le joueur a bien saisi un pseudo
    if (pseudo === "") {

        alert("Veuillez entrer un pseudo avant de commencer.");

        champPseudo.focus();

        return;

    }

    // Enregistrer le pseudo et les reglages
    localStorage.setItem("pseudoMetroGuessr", pseudo);
    localStorage.setItem("nombreManchesMetroGuessr", nombreManches);
    localStorage.setItem("difficulteMetroGuessr", difficulte);

    // Aller vers la page du jeu
    window.location.href = "../page_de_jeu/jeu.html";
});

const boutonRetour = document.getElementById("bouton-retour");

boutonRetour.addEventListener("click", function() {

    ecranReglages.classList.remove("actif");
    ecranAccueil.classList.add("actif");

    indicateur2.classList.remove("actif-indicateur");
    indicateur1.classList.add("actif-indicateur");

});