// 1.1 Inserta dinamicamente en un html un div vacio con javascript.

const newDiv = document.createElement('div');
document.body.appendChild(newDiv);

// 1.2 Inserta dinamicamente en un html un div que contenga una p con javascript.

const newDiv2 = document.createElement('div');
const newP = document.createElement('p');
newP.textContent = 'Soy una p dinámica!';
newDiv2.appendChild(newP);
document.body.appendChild(newDiv2);

// 1.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un 
// loop con javascript.

for (let i = 1; i <= 6; i++) {
    const newDivLoop = document.createElement('div');
    const newPLoop = document.createElement('p');   
    newPLoop.textContent = `Soy la p número ${i}`;
    newDivLoop.appendChild(newPLoop);
    document.body.appendChild(newDivLoop);
}   


// 1.4 Inserta dinamicamente con javascript en un html una p con el 
// texto 'Soy dinámico!'.

const newPDynamic = document.createElement('p');
newPDynamic.textContent = 'Soy dinámico!';
document.body.appendChild(newPDynamic);

// 1.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.

const h2Element = document.querySelector('h2.fn-insert-here');
h2Element.textContent = 'Wubba Lubba dub dub';


// 1.6 Basandote en el siguiente array crea una lista ul > li con 
// los textos del array.

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const ulElement = document.createElement('ul');

for (const app of apps) {
    const liElement = document.createElement('li');
    liElement.textContent = app;
    ulElement.appendChild(liElement);
}

document.body.appendChild(ulElement);

// 1.7 Elimina todos los nodos que tengan la clase .fn-remove-me

const elementsToRemove = document.querySelectorAll('.fn-remove-me');
elementsToRemove.forEach(element => {
    element.remove();
});

// 1.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. 
// Recuerda que no solo puedes insertar elementos con .appendChild.

const divs = document.querySelectorAll('div');
const newPMiddle = document.createElement('p');
newPMiddle.textContent = 'Voy en medio!';

divs[0].insertAdjacentElement('afterend', newPMiddle);

// 1.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase 
// .fn-insert-here  

const divsToInsert = document.querySelectorAll('div.fn-insert-here');
divsToInsert.forEach(div => {
    const newPInside = document.createElement('p');
    newPInside.textContent = 'Voy dentro!';
    div.appendChild(newPInside);
});
