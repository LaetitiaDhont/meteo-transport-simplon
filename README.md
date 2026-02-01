# Application météo – écrans de transport
Application web embarquée permettant l’affichage des données météo d'une ville en France
au travers d'un fichier JSON.

## Commment l'utiliser ?
1 - Renseigner le fichier **config.json** avec la latitude et longitude (au format Integer) et la ville (au format String).

2 - Dans VSCode, ouvrir le fichier **index.html** en localhost en utilisant l'extension Live Server (clic droit > Open with Live Server)

## Outils et langages utilisés
- HTML / CSS / JavaScript
- API Open-Meteo

## Fonctionnalités
- Ville configurée via fichier de configuration JSON
- Récupération des données météo de l'API Open-Meteo
- Rafraîchissement automatique toutes les heures

## Améliorations possibles
- Récupérer automatiquement la latitude et longitude de la ville définie dans le JSON 
- Améliorer la mise en page de l'interface
