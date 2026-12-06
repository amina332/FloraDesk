const plantes_nav_button = document.getElementById("plantes_nav_button")
const meteo_nav_button = document.getElementById("meteo_nav_button")

const plantes_section = document.getElementById("plantes_section")
const meteo_section = document.getElementById("meteo_section")

plantes_nav_button.addEventListener("click", function () {

    // Afficher la section Plantes
    plantes_section.classList.remove("hidden")
    meteo_section.classList.add("hidden")

    // Design du bouton Plantes
    plantes_nav_button.classList.add("bg-green-700", "text-white")
    plantes_nav_button.classList.remove("text-green-100" , "hover:bg-green-800")

    // Design du bouton Météo
    meteo_nav_button.classList.remove("bg-green-700", "text-white")
    meteo_nav_button.classList.add("text-green-100" , "hover:bg-green-800")

})


meteo_nav_button.addEventListener("click", function () {

    // Afficher la section Météo
    meteo_section.classList.remove("hidden")
    plantes_section.classList.add("hidden")

    // Design du bouton Météo
    meteo_nav_button.classList.add("bg-green-700", "text-white")
    meteo_nav_button.classList.remove("text-green-100" , "hover:bg-green-800")

    // Design du bouton Plantes
    plantes_nav_button.classList.remove("bg-green-700", "text-white")
    plantes_nav_button.classList.add("text-green-100" , "hover:bg-green-800")

})