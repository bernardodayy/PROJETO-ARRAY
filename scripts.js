const list = document.querySelector('ul');
const button = document.querySelector('.show-all');
const mapAll = document.querySelector('.map-all');
const sumAll = document.querySelector('.sum-all');
const filterAll = document.querySelector('.filter-all');

function formatcurrency(value) {
    const  newValue = value.toLocaleString('pt-BR', { 
        style: 'currency', 
        currency: 'BRL' });
    return newValue;
}






function showAll(productsArray) {

    let myLi = '';
    productsArray.forEach((product) => {
        myLi += `
    <li>
        <img src="${product.src}">
        <p>${product.name}</p>
        <p class="item-price"> ${formatcurrency(product.price)}</p>    
    </li>
`
    })

    list.innerHTML = myLi;
}



function mapAllItems() {
    const newPrice = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9, // 10% desconto
    }))
    showAll(newPrice);
}



function sumAllItems() {
    const total = menuOptions.reduce((acc, product) => acc + product.price, 0);
    list.innerHTML = `
   <li>
   <p>Valor Total dos itens é: R$ ${total}</p>
   </li>
   `
}


function filterAllItems() {
    const filterjustvegan = menuOptions.filter((product) => product.vegan);
    showAll(filterjustvegan);
}

button.addEventListener('click', () => showAll(menuOptions));
mapAll.addEventListener('click', mapAllItems);
sumAll.addEventListener('click', sumAllItems);
filterAll.addEventListener('click', filterAllItems)        