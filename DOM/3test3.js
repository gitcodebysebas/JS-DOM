// 1.1 Basandote en el array siguiente, crea una lista ul > li 
// dinámicamente en el html que imprima cada uno de los paises.

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const ulElement = document.createElement('ul');
for (const country of countries) {
	const liElement = document.createElement('li');
	liElement.textContent = country;
	ulElement.appendChild(liElement);
}
document.body.appendChild(ulElement);


// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.

const elementToRemove = document.querySelector('.fn-remove-me');
if (elementToRemove) {
	elementToRemove.remove();
}

// 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos 
// en el div de html con el atributo data-function="printHere".

const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

const printHereDiv = document.querySelector('[data-function="printHere"]');
if (printHereDiv) {
	const ulElement = document.createElement('ul');
	for (const car of cars) {
		const liElement = document.createElement('li');
		liElement.textContent = car;
		ulElement.appendChild(liElement);
	}
	printHereDiv.appendChild(ulElement);
}

// 1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento 
// h4 para el titulo y otro elemento img para la imagen.
	
const countriesImages = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const containerDiv = document.createElement('div');
for (const countryImage of countriesImages) {
	const divElement = document.createElement('div');
	const h4Element = document.createElement('h4');
	h4Element.textContent = countryImage.title;
	const imgElement = document.createElement('img');
	imgElement.src = countryImage.imgUrl;
	imgElement.alt = countryImage.title;
	divElement.appendChild(h4Element);
	divElement.appendChild(imgElement);
	containerDiv.appendChild(divElement);
}
document.body.appendChild(containerDiv);


// 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último 
// elemento de la serie de divs.

const removeLastButton = document.createElement('button');
removeLastButton.textContent = 'Eliminar último div';
removeLastButton.addEventListener('click', () => {
	const divs = containerDiv.querySelectorAll('div');
	if (divs.length > 0) {
		containerDiv.removeChild(divs[divs.length - 1]);
	}
});

document.body.appendChild(removeLastButton);

// 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los 
// divs que elimine ese mismo elemento del html. 

const divs = containerDiv.querySelectorAll('div');
divs.forEach((div, index) => {
	const removeButton = document.createElement('button');
	removeButton.textContent = `Eliminar div ${index + 1}`;
	removeButton.addEventListener('click', () => {
		containerDiv.removeChild(div);
	});
	div.appendChild(removeButton);
});

