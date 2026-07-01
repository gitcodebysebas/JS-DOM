
// Utiliza el array para crear dinamicamente una lista 
// ul > li de elementos en el div de html con el 
// atributo data-function="printHere".

const places = [
    "Gondor", 
    "Mordor", 
    "Rivendel", 
    "La Comarca", 
    "Nümenor",
];

const printHereDiv = document.querySelector('[data-function="printHere"]');

const ulElement = document.createElement('ul');

for (const place of places) {
    const liElement = document.createElement('li');
    liElement.textContent = place;
    ulElement.appendChild(liElement);
}

printHereDiv.appendChild(ulElement);

