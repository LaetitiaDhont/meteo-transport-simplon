// Écran de chargement
export function showLoading() {
  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("error").classList.add("hidden");
  document.getElementById("content").classList.add("hidden");
}

// Message d'erreur
export function showError(message) {
  document.getElementById("loading").classList.add("hidden");
  document.getElementById("error").classList.remove("hidden");
  document.getElementById("content").classList.add("hidden");
  document.getElementById("errorMessage").textContent = message;
}

//Affiche la météo
export function showContent() {
  document.getElementById("loading").classList.add("hidden");
  document.getElementById("error").classList.add("hidden");
  document.getElementById("content").classList.remove("hidden");
}

// MAJ du texte dans index.html
export function updateWeatherUI(config, data) {
  const isDay = data.current_weather.is_day;

  document.getElementById("city").textContent = config.ville;
  document.getElementById("temp").textContent = `Température : ${data.current_weather.temperature}${data.current_weather_units.temperature}`;
  document.getElementById("description").textContent = "Météo actuelle";
  document.getElementById("max_temp").textContent = `Max : ${data.daily.temperature_2m_max[0]}${data.current_weather_units.temperature}`;
  document.getElementById("min_temp").textContent = `Min : ${data.daily.temperature_2m_min[0]}${data.current_weather_units.temperature}`;
  document.getElementById("windspeed").textContent = `Vent : ${data.current_weather.windspeed}${data.current_weather_units.windspeed}`; 

  const icon = document.getElementById("dayIcon");
  const descriptionDay = document.getElementById("description");

// Chargement des images en fonction du jour ou de la nuit isDay de l'API
  if (isDay === 1) {
    icon.src = "images/soleil.jpg";
    icon.alt = "Temps de jour";
    descriptionDay.textContent = "Jour";
  } else if (isDay === 0) {
    icon.src = "images/lune.jpg";
    icon.alt = "Temps de nuit";
    descriptionDay.textContent = "Nuit";
  }

}

//Heure et date du jour
export function updateDateTime() {
  const now = new Date();
  document.getElementById("dateTime").textContent = now.toLocaleString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });


}