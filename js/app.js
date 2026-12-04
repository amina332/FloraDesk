let plantes = []              /*recuperer plantes */

let quantiteTotale = 0

let valeurTotale = 0

let idPlanteAModifier = null;

const editNomPlante = document.getElementById("editNomPlante");
const editNomScientifique = document.getElementById("editNomScientifique");
const editCategoriePlante = document.getElementById("editCategoriePlante");
const editExpositionPlante = document.getElementById("editExpositionPlante");
const editArrosagePlante = document.getElementById("editArrosagePlante");
const editQuantitePlante = document.getElementById("editQuantitePlante");
const editPrixPlante = document.getElementById("editPrixPlante");
const editImagePlante = document.getElementById("editImagePlante");

const editErreurFormulaire = document.getElementById("editErreurFormulaire");
const editErreurScientifique = document.getElementById("editErreurScientifique");
const editErreurCategorie = document.getElementById("editErreurCategorie");
const editErreurExposition = document.getElementById("editErreurExposition");
const editErreurArrosage = document.getElementById("editErreurArrosage");
const editErreurQuantite = document.getElementById("editErreurQuantite");
const editErreurPrix = document.getElementById("editErreurPrix");
const editErreurUrl = document.getElementById("editErreurUrl");

const formulaire_plante_modifier = document.getElementById("formulaire_plante_modifier");
const fermer_modifier_popup = document.getElementById("fermer_modifier_popup");
const modifierPlant = document.getElementById("modifier_plant");

fermer_modifier_popup.addEventListener("click", function () {
    popup_modifier_plante.classList.remove("flex")
    popup_modifier_plante.classList.add("hidden")
})

function afficherLesPlantes() {
    listeDesPlantes.innerHTML = ""   /*vider le contenue precedent */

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

            idPlanteAModifier = planteModifier.id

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
            if (confirmation === false) {
                return
            }

            plantes = plantes.filter(function (plante) {
                return plante.id !== plantes[i].id   /*i recupere la position de plante dans tableau */
            })
            afficherLesPlantes()
            nombreReferences.textContent = plantes.length   /*pour qu on supp une carte le nombre de reference diminue */

            quantiteTotale = 0
            valeurTotale = 0
            for (let j = 0; j < plantes.length; j++) {
                quantiteTotale = quantiteTotale + plantes[j].quantity
                valeurTotale = valeurTotale + (plantes[j].quantity * plantes[j].price)

            }

            Quantitetotale.textContent = quantiteTotale
            valeurtotale.textContent = valeurTotale + " DH"
            console.log(plantes);

        })

        /*ajouter les elemnts dans la carte */
        carte.appendChild(image)
        carte.appendChild(nom)
        carte.appendChild(categorie)
        carte.appendChild(prix)
        carte.appendChild(quantite)
        if (plantes[i].quantity <= 5) {                 /*i est la position de la plante dans le tableau */
            let badgeStock = document.createElement("span")   /*creer un elem html span */
            badgeStock.textContent = "stock critique"
            badgeStock.className ="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-bold inline-block ml-2"
            carte.appendChild(badgeStock)
            
        }
        carte.appendChild(button_cart_container)
        button_cart_container.appendChild(boutonModifier)
        button_cart_container.appendChild(boutonSupprimer)

        listeDesPlantes.appendChild(carte)
    }

    
}

function actualiserKPIs() {
    
    let nombreDeReferences = plantes.reduce(function(total , plante){       /*parcourir le tabl et calculer une seul resultat */
        return total +1
    } , 0)                  /*le compteur commance a 0 */
    nombreReferences.textContent = nombreDeReferences

    let QuantiteTotale = plantes.reduce(function (total, plante) {
        return total + plante.quantity
    } , 0)
    Quantitetotale.textContent = QuantiteTotale
}

formulaire_plante_modifier.addEventListener("submit", function (event) {

    event.preventDefault();

    let formulaireValide = true

    // Chercher la plante à modifier
    let planteModifier = plantes.find(function (plante) {
        return plante.id === idPlanteAModifier;
    });

    if (!regexNom.test(editNomPlante.value)) {
        editErreurFormulaire.textContent = "Le nom doit contenir uniquement des lettres";
        formulaireValide = false;
    } else {
        editErreurFormulaire.textContent = "";
    }

    /* Validation du nom scientifique */
    if (!regexScientifique.test(editNomScientifique.value)) {
        editErreurScientifique.textContent = "Le nom scientifique est incorrect";
        formulaireValide = false;
    } else {
        editErreurScientifique.textContent = "";
    }

    /* Validation de la catégorie */
    if (!regexCategorie.test(editCategoriePlante.value)) {
        editErreurCategorie.textContent = "La catégorie de la plante est incorrecte";
        formulaireValide = false;
    } else {
        editErreurCategorie.textContent = "";
    }

    /* Validation de l'exposition */
    if (!regexExposition.test(editExpositionPlante.value)) {
        editErreurExposition.textContent = "L'exposition de la plante est incorrecte";
        formulaireValide = false;
    } else {
        editErreurExposition.textContent = "";
    }

    /* Validation de l'arrosage */
    if (!regexArrosage.test(editArrosagePlante.value)) {
        editErreurArrosage.textContent = "L'arrosage de la plante est incorrect";
        formulaireValide = false;
    } else {
        editErreurArrosage.textContent = "";
    }

    /* Validation de la quantité */
    if (editQuantitePlante.value <= 0 || editQuantitePlante.value === "") {
        editErreurQuantite.textContent = "La quantité doit être supérieure à 0.";
        formulaireValide = false;
    } else {
        editErreurQuantite.textContent = "";
    }

    /* Validation du prix */
    if (editPrixPlante.value <= 0 || editPrixPlante.value === "") {
        editErreurPrix.textContent = "Le prix doit être supérieur à 0.";
        formulaireValide = false;
    } else {
        editErreurPrix.textContent = "";
    }

    /* Validation de l'image */
    if (!regexUrl.test(editImagePlante.value)) {
        editErreurUrl.textContent = "Veuillez entrer une URL valide.";
        formulaireValide = false;
    } else {
        editErreurUrl.textContent = "";
    }

    /* Vérifier si le formulaire est valide */
    if (!formulaireValide) {
        return;
    }

    // Modifier ses informations
    planteModifier.name = editNomPlante.value;
    planteModifier.scientificName = editNomScientifique.value;
    planteModifier.category = editCategoriePlante.value;
    planteModifier.exposition = editExpositionPlante.value;
    planteModifier.watering = editArrosagePlante.value;
    planteModifier.quantity = Number(editQuantitePlante.value);
    planteModifier.price = Number(editPrixPlante.value);
    planteModifier.image = editImagePlante.value;

    // Actualiser les cartes
    afficherLesPlantes();

    // Fermer le popup
    popup_modifier_plante.classList.remove("flex");
    popup_modifier_plante.classList.add("hidden");

    // Vider le formulaire
    formulaire_plante_modifier.reset();

    console.log(plantes);
});


async function chargerPlantes() {
    try {
        const reponce = await fetch("./data/plants.json")
        const donnees = await reponce.json()

        plantes = donnees.plants.slice(0, 12)
        afficherLesPlantes()
        nombreReferences.textContent = plantes.length

        for (let i = 0; i < plantes.length; i++) {
            quantiteTotale = quantiteTotale + plantes[i].quantity
            valeurTotale = valeurTotale + (plantes[i].quantity * plantes[i].price)


        }
        Quantitetotale.textContent = quantiteTotale
        valeurtotale.textContent = valeurTotale + "DH"

        console.log(plantes);
    } catch (erreur) {
        console.log("Erreur lors du chargement des plantes", erreur);

    }

}

const recherche_ville = document.getElementById("rechercheVille")
const recherchePlante = document.getElementById("recherchePlante")
const ouvrirPopup = document.getElementById("ouvrirPopup")
const nombreReferences = document.getElementById("nombreReferences")
const Quantitetotale = document.getElementById("QuantiteTotale")
const valeurtotale = document.getElementById("valeurTotale")
const listeDesPlantes = document.getElementById("listeDesPlantes")
const erreurFormulaire = document.getElementById("erreurFormulaire")
const erreurScientifique = document.getElementById("erreurScientifique")
const erreurCategorie = document.getElementById("erreurCategorie")
const erreurExposition = document.getElementById("erreurExposition")
const erreurArrosage = document.getElementById("erreurArrosage")
const erreurquantite = document.getElementById("erreurquantite")
const erreurPrix = document.getElementById("erreurPrix")
const erreurUrl = document.getElementById("erreurUrl")

const regexNom = /^[A-Za-zÀ-ÿ\s]+$/
const regexCategorie = /^[A-Za-zÀ-ÿ\s]+$/
const regexScientifique = /^[A-Za-zÀ-ÿ\s.]+$/
const regexExposition = /^[A-Za-zÀ-ÿ\s]+$/
const regexArrosage = /^[A-Za-zÀ-ÿ\s]+$/
const regexUrl = /^https?:\/\/.+/

chargerPlantes()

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

    // if (idPlanteAModifier !== null) {

    //     let planteAModifier = plantes.find(function (plante) {        /*trouver la plante modifier */
    //         return plante.id === idPlanteAModifier
    //     })

    //     planteAModifier.name = nomPlante.value
    //     planteAModifier.scientificName = nomScientifique.value
    //     planteAModifier.category = categoriePlante.value
    //     planteAModifier.exposition = expositionPlante.value
    //     planteAModifier.watering = arrosagePlante.value
    //     planteAModifier.quantity = Number(quantitePlante.value)
    //     planteAModifier.price = Number(prixPlante.value)
    //     planteAModifier.image = imagePlante.value

    // } else {
    //     plantes.push(nouvellePlante)
    // }

    plantes.push(nouvellePlante)     /*ajouter ma nvl plante a la fin de tabl des plantes */
    console.log(nouvellePlante)
    afficherLesPlantes()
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
