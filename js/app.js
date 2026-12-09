const editNomPlante = document.getElementById("editNomPlante")
const editNomScientifique = document.getElementById("editNomScientifique")
const editCategoriePlante = document.getElementById("editCategoriePlante")
const editExpositionPlante = document.getElementById("editExpositionPlante")
const editArrosagePlante = document.getElementById("editArrosagePlante")
const editQuantitePlante = document.getElementById("editQuantitePlante")
const editPrixPlante = document.getElementById("editPrixPlante")
const editImagePlante = document.getElementById("editImagePlante")

const editErreurFormulaire = document.getElementById("editErreurFormulaire")
const editErreurScientifique = document.getElementById("editErreurScientifique")
const editErreurCategorie = document.getElementById("editErreurCategorie")
const editErreurExposition = document.getElementById("editErreurExposition")
const editErreurArrosage = document.getElementById("editErreurArrosage")
const editErreurQuantite = document.getElementById("editErreurQuantite")
const editErreurPrix = document.getElementById("editErreurPrix")
const editErreurUrl = document.getElementById("editErreurUrl")

const formulaire_plante_modifier = document.getElementById("formulaire_plante_modifier")
const fermer_modifier_popup = document.getElementById("fermer_modifier_popup")
const modifierPlant = document.getElementById("modifier_plant")

const popup_ajouter_plante = document.getElementById("popup_ajouter_plante")
const popup_modifier_plante = document.getElementById("popup_modifier_plante")
const formulairePlante = document.getElementById("formulairePlante")
const nomPlante = document.getElementById("nomPlante")
const nomScientifique = document.getElementById("nomScientifique")
const categoriePlante = document.getElementById("categoriePlante")
const expositionPlante = document.getElementById("expositionPlante")
const arrosagePlante = document.getElementById("arrosagePlante")
const quantitePlante = document.getElementById("quantitePlante")
const prixPlante = document.getElementById("prixPlante")
const imagePlante = document.getElementById("imagePlante")
const fermerPopup = document.getElementById("fermerPopup")
const quantite_totale = document.getElementById("quantite_totale")
const valeur_totale = document.getElementById("valeur_totale")
const nombre_references = document.getElementById("nombre_references")
const recherchePlante = document.getElementById("recherchePlante")
const filtreCategorie = document.getElementById("filtreCategorie")
const trierPlantes = document.getElementById("trierPlantes")
const loaderPlantes = document.getElementById("loaderPlantes")
const erreurChargementPlantes = document.getElementById("erreurChargementPlantes")

const regexNom = /^[A-Za-zÀ-ÿ\s]+$/
const regexCategorie = /^[A-Za-zÀ-ÿ\s]+$/
const regexScientifique = /^[A-Za-zÀ-ÿ\s.]+$/
const regexExposition = /^[A-Za-zÀ-ÿ\s]+$/
const regexArrosage = /^[A-Za-zÀ-ÿ\s]+$/
const regexUrl = /^https?:\/\/.+/

let plantes = []              /*recuperer plantes */

let idPlanteAModifier = null;

function afficherLesPlantes(plantes) {
    listeDesPlantes.innerHTML = ""   /*vider le contenue precedent */

    // Vérifier si aucune plante ne correspond à la recherche
    if (plantes.length === 0) {

        let messageVide = document.createElement("p");

        messageVide.textContent = "Aucune plante trouvée 🌱";

        // Ajouter le style
        messageVide.className = "text-center text-gray-500 py-8"

        // Ajouter le message dans la liste
        listeDesPlantes.appendChild(messageVide)

        return
    }
    /*la boucle qui creer une carte */
    for (let i = 0; i < plantes.length; i++) {
        let carte = document.createElement("article")

        carte.className = "bg-white rounded-2xl shadow-sm overflow-hidden p-2.5"

        let image = document.createElement("img")  /*creer et configurer l image */
        image.src = plantes[i].image
        image.alt = plantes[i].name
        image.className = "w-full h-48 object-cover rounded-xl"

        let nom = document.createElement("h3")
        nom.textContent = plantes[i].name
        nom.className = "font-bold text-gray-900 mt-3"

        let nomScientifique = document.createElement("p")
        nomScientifique.textContent = "nom scientifique :" + plantes[i].scientificName
        nomScientifique.className = "text-sm text-gray-500 italic"

        let categorie = document.createElement("p")     /*creer et affich la categorie */
        categorie.textContent = "Categorie :" + plantes[i].category
        categorie.className = "text-sm text-gray-500"

        carte.className = "bg-white rounded-2xl shadow-sm overflow-hidden p-2.5"

        let prix = document.createElement("p") /*.... les prix */
        prix.textContent = "Prix :" + plantes[i].price + "DH"
        prix.className = "font-bold text-green-900 mt-2"

        carte.className = "bg-white rounded-2xl shadow-sm overflow-hidden p-2.5"

        let quantite = document.createElement("p")/*.... la quantite */
        quantite.textContent = "Quantite :" + plantes[i].quantity
        quantite.className = "text-sm text-gray-500 inline-block"

        let boutonModifier = document.createElement("button")
        boutonModifier.textContent = "Modifier"
        boutonModifier.className = "w-full bg-green-700 text-white rounded-lg py-2 mt-3 hover:bg-green-800"

        let button_cart_container = document.createElement("div")
        button_cart_container.className = "flex gap-1.5"

        boutonModifier.addEventListener("click", function () {

            let planteModifier = plantes.find(function (plante) {             /*find cherche dans le tableau plantes la plante qui possède le même identifiant que la plante de la carte. */
                return plante.id === plantes[i].id
            })

            idPlanteAModifier = planteModifier.id       /* idPlanteAModifier souvegarde la modification*/

            /*Remplir les champs avec les anciennes informations*/
            editNomPlante.value = planteModifier.name;
            editNomScientifique.value = planteModifier.scientificName;
            editCategoriePlante.value = planteModifier.category;
            editExpositionPlante.value = planteModifier.exposition;
            editArrosagePlante.value = planteModifier.watering;
            editQuantitePlante.value = planteModifier.quantity;
            editPrixPlante.value = planteModifier.price;
            editImagePlante.value = planteModifier.image;

            /*Ouvrir le formulaire*/
            popup_modifier_plante.classList.remove("hidden")
            popup_modifier_plante.classList.add("flex")
        })

        let boutonSupprimer = document.createElement("button")
        boutonSupprimer.textContent = "Supprimer"
        boutonSupprimer.className = "w-full bg-red-500 text-white rounded-lg py-2 mt-3 hover:bg-red-600"

        boutonSupprimer.addEventListener("click", function () {

            let confirmation = confirm("Est se que vous avez sure?")
            if (!confirmation) {
                return
            }

            plantes = plantes.filter(function (plante) {
                return plante.id !== plantes[i].id   /*i recupere la position de plante dans tableau */
            })
            afficherLesPlantes(plantes)
        })

        /*ajouter les elemnts dans la carte */
        carte.appendChild(image)
        carte.appendChild(nom)
        carte.appendChild(categorie)
        carte.appendChild(prix)
        carte.appendChild(quantite)
        carte.appendChild(nomScientifique)

        if (plantes[i].quantity <= 5) {                 /*i est la position de la plante dans le tableau */
            let badgeStock = document.createElement("span")   /*creer un elem html span */
            badgeStock.textContent = "stock critique"
            badgeStock.className = "bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold inline-block ml-2"
            carte.appendChild(badgeStock)
        }
        carte.appendChild(button_cart_container)
        button_cart_container.appendChild(boutonModifier)
        button_cart_container.appendChild(boutonSupprimer)

        listeDesPlantes.appendChild(carte)
    }

    actualiserKPIs(plantes)
}


function rechercherPlante() {

    // Récupérer le texte saisi dans le champ de recherche
    let texteRecherche = recherchePlante.value.toLowerCase().trim();

    let plantesFiltrees = plantes.filter(function (plante) {

        // Vérifier si le nom commun contient le texte recherché
        return plante.name.toLowerCase().includes(texteRecherche) ||

            // Vérifier si le nom scientifique contient le texte recherché
            plante.scientificName.toLowerCase().includes(texteRecherche);

    })

    afficherLesPlantes(plantesFiltrees);
}

function filtrerParCategorie() {

    // Récupérer la catégorie sélectionnée
    let categorieChoisie = filtreCategorie.value;

    // Filtrer les plantes selon la catégorie choisie
    let plantesFiltrees = plantes.filter(function (plante) {

        return categorieChoisie === "" || plante.category === categorieChoisie;

    });

    afficherLesPlantes(plantesFiltrees);
}

// Créer la fonction pour trier les plantes
function trierLesPlantes() {

    let ordre = trierPlantes.value;

    // Copier le tableau des plantes
    let plantesTriees = plantes;

    if (ordre === "AZ") {

        plantesTriees.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });

    }

    // Vérifier si l'utilisateur choisit Z-A
    else if (ordre === "ZA") {

        // Trier les plantes par ordre alphabétique inverse
        plantesTriees.sort(function (a, b) {
            return b.name.localeCompare(a.name);
        })

    }

    else if (ordre === "prixCroissant") {

        // Trier du prix le plus petit au plus grand
        plantesTriees.sort(function (a, b) {
            return a.price - b.price;
        });

    }

    // Vérifier si l'utilisateur choisit le prix décroissant
    else if (ordre === "prixDecroissant") {

        // Trier du prix le plus grand au plus petit
        plantesTriees.sort(function (a, b) {
            return b.price - a.price;
        });

    }

    // Trier les plantes par quantité
    else if (ordre === "quantite") {

        plantesTriees.sort(function (a, b) {
            return a.quantity - b.quantity;
        });

    }

    afficherLesPlantes(plantesTriees);
}

// Détecter le changement de catégorie
filtreCategorie.addEventListener("change", function () {
    appliquerFiltres()
})

// Détecter chaque changement dans le champ de recherche
recherchePlante.addEventListener("input", function () {
    appliquerFiltres()
})

trierPlantes.addEventListener("change", function () {
    trierLesPlantes()
})

function actualiserKPIs(plantes) {

    let quantiteTotale = 0   // remis à zéro à chaque appel
    let valeurTotale = 0

    for (let i = 0; i < plantes.length; i++) {
        quantiteTotale += plantes[i].quantity
        valeurTotale += plantes[i].quantity * plantes[i].price
    }

    nombre_references.textContent = plantes.length
    quantite_totale.textContent = quantiteTotale
    valeur_totale.textContent = valeurTotale + " DH"
}

async function chargerPlantes() {

    loaderPlantes.classList.remove("hidden");
    erreurChargementPlantes.classList.add("hidden");

    try {

        const response = await fetch("./data/plants.json");

        if (!response.ok) {
            throw new Error("Erreur de chargement JSON");
        }
        const donnees = await response.json();

        plantes = donnees.plants.slice(0, 70);

        afficherLesPlantes(plantes);

    } catch (erreur) {

        erreurChargementPlantes.classList.remove("hidden");

        console.log("Erreur lors du chargement des plantes", erreur);

    } finally {

        loaderPlantes.classList.add("hidden");

    }
}

// Fonction pour rechercher filtrer et trier les plantes
function appliquerFiltres() {

    // Récupérer le texte recherché
    let texteRecherche = recherchePlante.value.toLowerCase().trim();

    // Récupérer la catégorie choisie
    let categorieChoisie = filtreCategorie.value;

    // Créer un tableau pour garder les plantes correspondantes
    let plantesFiltrees = [];

    // Parcourir toutes les plantes
    for (let i = 0; i < plantes.length; i++) {

        let nomCorrespond = plantes[i].name.toLowerCase().includes(texteRecherche) ||
            plantes[i].scientificName.toLowerCase().includes(texteRecherche);

        let categorieCorrespond = categorieChoisie === "" ||
            plantes[i].category === categorieChoisie;

        if (nomCorrespond && categorieCorrespond) {
            plantesFiltrees.push(plantes[i]);
        }
    }
    afficherLesPlantes(plantesFiltrees)
}

formulaire_plante_modifier.addEventListener("submit", function (event) {
    event.preventDefault();

    let formulaireValide = true

    // Chercher la plante à modifier
    let planteModifier = plantes.find(function (plante) {
        return plante.id === idPlanteAModifier;
    });

    if (!regexNom.test(editNomPlante.value)) {
        editErreurFormulaire.textContent = "Le nom doit contenir uniquement des lettres"
        formulaireValide = false
    } else {
        editErreurFormulaire.textContent = ""
    }

    /* Validation du nom scientifique */
    if (!regexScientifique.test(editNomScientifique.value)) {
        editErreurScientifique.textContent = "Le nom scientifique est incorrect"
        formulaireValide = false
    } else {
        editErreurScientifique.textContent = ""
    }

    /* Validation de la catégorie */
    if (!regexCategorie.test(editCategoriePlante.value)) {
        editErreurCategorie.textContent = "La catégorie de la plante est incorrecte"
        formulaireValide = false
    } else {
        editErreurCategorie.textContent = ""
    }

    /* Validation de l'exposition */
    if (!regexExposition.test(editExpositionPlante.value)) {
        editErreurExposition.textContent = "L'exposition de la plante est incorrecte"
        formulaireValide = false
    } else {
        editErreurExposition.textContent = ""
    }

    /* Validation de l'arrosage */
    if (!regexArrosage.test(editArrosagePlante.value)) {
        editErreurArrosage.textContent = "L'arrosage de la plante est incorrect"
        formulaireValide = false
    } else {
        editErreurArrosage.textContent = ""
    }

    /* Validation de la quantité */
    if (editQuantitePlante.value <= 0 || editQuantitePlante.value === "") {
        editErreurQuantite.textContent = "La quantité doit être supérieure à 0."
        formulaireValide = false
    } else {
        editErreurQuantite.textContent = ""
    }

    /* Validation du prix */
    if (editPrixPlante.value <= 0 || editPrixPlante.value === "") {
        editErreurPrix.textContent = "Le prix doit être supérieur à 0."
        formulaireValide = false
    } else {
        editErreurPrix.textContent = ""
    }

    /* Validation de l'image */
    if (!regexUrl.test(editImagePlante.value)) {
        editErreurUrl.textContent = "Veuillez entrer une URL valide."
        formulaireValide = false
    } else {
        editErreurUrl.textContent = ""
    }

    /* Vérifier si le formulaire est valide */
    if (!formulaireValide) {
        return;
    }

    // Modifier ses informations
    planteModifier.name = editNomPlante.value
    planteModifier.scientificName = editNomScientifique.value
    planteModifier.category = editCategoriePlante.value
    planteModifier.exposition = editExpositionPlante.value
    planteModifier.watering = editArrosagePlante.value
    planteModifier.quantity = Number(editQuantitePlante.value)
    planteModifier.price = Number(editPrixPlante.value)
    planteModifier.image = editImagePlante.value

    // Actualiser les cartes
    afficherLesPlantes(plantes)

    // Fermer le popup
    popup_modifier_plante.classList.remove("flex")
    popup_modifier_plante.classList.add("hidden")

    // Vider le formulaire
    formulaire_plante_modifier.reset()

    console.log(plantes)
});

fermer_modifier_popup.addEventListener("click", function () {
    popup_modifier_plante.classList.remove("flex")
    popup_modifier_plante.classList.add("hidden")
})

formulairePlante.addEventListener("submit", function (event) {
    event.preventDefault()

    let formulaireValide = true
    console.log("Le formulaire est envoyé")

    if (!regexNom.test(nomPlante.value)) {
        erreurFormulaire.textContent = "le nom doit contenir uniquement des lettres"
        formulaireValide = false

    } else {
        erreurFormulaire.textContent = ""
    }

    /*effacer message d erreur */

    if (!regexScientifique.test(nomScientifique.value)) {
        erreurScientifique.textContent = "le nom Scientifique est inccorecte"
        formulaireValide = false
    } else {
        erreurScientifique.textContent = ""
    }

    if (!regexCategorie.test(categoriePlante.value)) {
        erreurCategorie.textContent = "la categorie de la plante est inccorecte"
        formulaireValide = false
    } else {
        erreurCategorie.textContent = ""
    }

    if (!regexExposition.test(expositionPlante.value)) {
        erreurExposition.textContent = "l'exposition de la plante est inccorecte"
        formulaireValide = false
    } else {
        erreurExposition.textContent = ""
    }

    if (!regexArrosage.test(arrosagePlante.value)) {
        erreurArrosage.textContent = "l' arrosage de la plante est inccorecte"
        formulaireValide = false
    } else {
        erreurArrosage.textContent = ""
    }

    if (quantitePlante.value <= 0 || quantitePlante.value === "") {
        erreurquantite.textContent = "La quantité doit être supérieure à 0."
        formulaireValide = false

    } else {
        erreurquantite.textContent = ""
    }

    if (prixPlante.value <= 0 || prixPlante.value === "") {
        erreurPrix.textContent = "Le prix doit être supérieur à 0."

        formulaireValide = false

    } else {
        erreurPrix.textContent = ""
    }

    if (!regexUrl.test(imagePlante.value)) {
        erreurUrl.textContent = "Veuillez entrer une URL valide."
        formulaireValide = false
    } else {
        erreurUrl.textContent = ""
    }

    if (formulaireValide === false) {
        return
    }

    let nouvelId = "plt-" + Date.now()   /*id de nvl plante */
    let nouvellePlante = {
        id: nouvelId,
        name: nomPlante.value,
        scientificName: nomScientifique.value,
        category: categoriePlante.value,
        exposition: expositionPlante.value,
        watering: arrosagePlante.value,
        quantity: Number(quantitePlante.value),
        price: Number(prixPlante.value),
        image: imagePlante.value               /*recuperer l image */
    }

    plantes.push(nouvellePlante)     /*ajouter ma nvl plante a la fin de tabl des plantes */
    console.log(nouvellePlante)
    afficherLesPlantes(plantes)
    formulairePlante.reset() /*vider le formulaire */

    popup_ajouter_plante.classList.remove("flex")
    popup_ajouter_plante.classList.add("hidden")
})

ouvrirPopup.addEventListener("click", function () {
    popup_ajouter_plante.classList.remove("hidden")
    popup_ajouter_plante.classList.add("flex")
})

fermerPopup.addEventListener("click", function () {
    popup_ajouter_plante.classList.remove("flex")
    popup_ajouter_plante.classList.add("hidden")
})

chargerPlantes()