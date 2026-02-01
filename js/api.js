// Récuperer les coordonnées méteo de l'API Open-Méteo
export async function getWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FParis`;
  const res = await fetch(url);
  const data = await res.json();
  return data;
}