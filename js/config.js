// Lire le fichier config.json
export async function loadConfig() {
  const res = await fetch("config/config.json");
  const config = await res.json();
  return config;
}