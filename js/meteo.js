// Récupérer le champ de recherche et le bouton
const rechercheVille = document.getElementById("rechercheVille")
const chercherMeteo = document.getElementById("chercherMeteo")

// Récupérer le chargement et le message d'erreur
const loaderMeteo = document.getElementById("loaderMeteo")
const erreurMeteo = document.getElementById("erreurMeteo")

// Récupérer les éléments qui afficheront les résultats
const resultatMeteo = document.getElementById("resultatMeteo")
const nomVilleMeteo = document.getElementById("nomVilleMeteo")
const descriptionMeteo = document.getElementById("descriptionMeteo")
const temperatureMeteo = document.getElementById("temperatureMeteo")
const ventMeteo = document.getElementById("ventMeteo")
const precipitationsMeteo = document.getElementById("precipitationsMeteo")
const conseilMeteo = document.getElementById("conseilMeteo")

const WEATHER_CODES = {
    0: { label: "Ciel dégagé", icon: "☀️" },
    1: { label: "Plutôt dégagé", icon: "🌤️" },
    2: { label: "Partiellement nuageux", icon: "⛅" },
    3: { label: "Couvert", icon: "☁️" },
    45: { label: "Brouillard", icon: "🌫️" },
    48: { label: "Brouillard givrant", icon: "🌫️" },
    51: { label: "Bruine légère", icon: "🌦️" },
    53: { label: "Bruine", icon: "🌦️" },
    55: { label: "Bruine forte", icon: "🌦️" },
    56: { label: "Bruine verglaçante", icon: "🌧️" },
    57: { label: "Bruine verglaçante", icon: "🌧️" },
    61: { label: "Pluie légère", icon: "🌧️" },
    63: { label: "Pluie", icon: "🌧️" },
    65: { label: "Pluie forte", icon: "🌧️" },
    66: { label: "Pluie verglaçante", icon: "🌧️" },
    67: { label: "Pluie verglaçante", icon: "🌧️" },
    71: { label: "Neige légère", icon: "🌨️" },
    73: { label: "Neige", icon: "🌨️" },
    75: { label: "Neige forte", icon: "❄️" },
    77: { label: "Grains de neige", icon: "🌨️" },
    80: { label: "Averses légères", icon: "🌦️" },
    81: { label: "Averses", icon: "🌧️" },
    82: { label: "Averses violentes", icon: "⛈️" },
    85: { label: "Averses de neige", icon: "🌨️" },
    86: { label: "Fortes averses de neige", icon: "❄️" },
    95: { label: "Orage", icon: "⛈️" },
    96: { label: "Orage avec grêle", icon: "⛈️" },
    99: { label: "Orage avec forte grêle", icon: "⛈️" },
}

async function afficherMeteo() {
    let ville = rechercheVille.value.trim()

    if (ville === "") {
        erreurMeteo.textContent = "veuillez saisir une ville"
        erreurMeteo.classList.remove("hidden")

        return
    }

    loaderMeteo.classList.remove("hidden")

    erreurMeteo.classList.add("hidden")


    try{
    let reponseVille = await fetch(
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(ville) +
        "&count=1&language=fr&format=json&countryCode=MA"
    );

    let donneesVille = await reponseVille.json()

    if (!donneesVille.results || donneesVille.results.length === 0) {
        erreurMeteo.textContent = "ville introuvable!"
        erreurMeteo.classList.remove("hidden")
        
        return
    }
    let villeTrouvee = donneesVille.results[0]

    let latitude = villeTrouvee.latitude

    let longitude = villeTrouvee.longitude

    // Recuperer les donnees météo de la ville
    let reponseMeteo = await fetch(
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        latitude +
        "&longitude=" +
        longitude +
        "&current=temperature_2m,precipitation,weather_code,wind_speed_10m&timezone=auto"
    );

    let donneesMeteo = await reponseMeteo.json()

    let temperature = donneesMeteo.current.temperature_2m

    let vent = donneesMeteo.current.wind_speed_10m

    let precipitations = donneesMeteo.current.precipitation

    let codeMeteo = donneesMeteo.current.weather_code

    // Chercher la description correspondant au code météo
    let meteo = WEATHER_CODES[codeMeteo]

    nomVilleMeteo.textContent = villeTrouvee.name

    descriptionMeteo.textContent = meteo.label + " " + meteo.icon

    temperatureMeteo.textContent = temperature + " °C"

    ventMeteo.textContent = vent + " km/h"

    precipitationsMeteo.textContent = precipitations + " mm"
    if (precipitations > 0) {

        conseilMeteo.textContent = "Il pleut, évitez d'arroser vos plantes."

    } else if (temperature >= 30) {

        conseilMeteo.textContent = "Il fait chaud, vérifiez l'humidité du sol."

    } else {

        conseilMeteo.textContent = "Vérifiez le sol avant d'arroser vos plantes."

    }

    resultatMeteo.classList.remove("hidden")

    resultatMeteo.classList.add("flex")



} catch (erreur) {

    // Afficher un message si la connexion échoue
    erreurMeteo.textContent = "Impossible de récupérer les données météo. Vérifiez votre connexion Internet.";
    erreurMeteo.classList.remove("hidden");

} finally {

    // Cacher le chargement dans tous les cas
    loaderMeteo.classList.add("hidden");

}}

chercherMeteo.addEventListener("click", function () {
    afficherMeteo();
})