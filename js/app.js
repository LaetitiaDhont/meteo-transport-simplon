import { loadConfig } from "./config.js";
import { getWeather } from "./api.js";
import { showLoading, showError, showContent, updateWeatherUI, updateDateTime } from "./dom.js";

//Garder la configuration
let configData = null;

// Chargement, appel de l'API et gestion des erreurs
async function refresh() {
  try {
    showLoading();

    if (!configData) {
      configData = await loadConfig();
    }

//API
    const weather = await getWeather(configData.latitude, configData.longitude);
    updateWeatherUI(configData, weather);
    updateDateTime();

    showContent();
  } catch (err) {
    showError(`Erreur lors de la récupération des données météo: ${err}`);
    console.error(err);
  }
}

// Lancement
refresh();

// Refresh toutes les heures
setInterval(refresh, 3600000);