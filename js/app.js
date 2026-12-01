let plantes = []              /*recuperer plantes */

let quantiteTotale = 0

let valeurTotale = 0

async function chargerPlantes() {
    try{
     const reponce = await fetch("./data/plants.json")
     const donnees = await reponce.json()

     plantes= donnees.plants
     nombreReferences.textContent = plantes.length

     for (let i = 0; i < plantes.length; i++) {
        quantiteTotale = quantiteTotale + plantes[i].quantity
        valeurTotale = valeurTotale + (plantes[i].quantity * plantes[i].price)

        
     }

     console.log(plantes);
    }catch (erreur){
        console.log("Erreur lors du chargement des plantes", erreur);
        
    }
     
}
chargerPlantes()


const recherche_ville = document.getElementById("rechercheVille")
const recherchePlante = document.getElementById("recherchePlante")
const ouvrirPopup = document.getElementById("ouvrirPopup")
const nombreReferences = document.getElementById("nombreReferences")
const Quantitetotale = document.getElementById("QuantiteTotale")
const valeurtotale = document.getElementById("valeurTotale")