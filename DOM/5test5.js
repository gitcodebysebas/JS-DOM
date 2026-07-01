
// Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html 
// que imprima cada uno de los albums.

const albums = [
    "De Mysteriis Dom Sathanas",
    "Reign of Blood",
    "Ride the Lightning",
    "Painkiller",
    "Iron Fist",
];

const ulElement = document.createElement('ul');

for (const album of albums) {
    const liElement = document.createElement('li');
    liElement.textContent = album;
    ulElement.appendChild(liElement);
}

document.body.appendChild(ulElement);
