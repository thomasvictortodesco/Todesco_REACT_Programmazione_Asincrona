import {get_products} from './async_functions.js';

const loader=document.querySelector('#loader')

const first_section=document.querySelector('#first_section');

const product_card = async () => {
    const prodotti= await get_products();
    console.log(prodotti);
    

setTimeout(()=>{
    loader.remove();

    prodotti.forEach(product => {
        let card= document.createElement('div');
        card.classList.add("col-lg-3");
        card.innerHTML=
            `
            <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">${product.nome}</h5>
                        <h6 class="card-subtitle mb-2 text-body-secondary">${product.prezzo}</h6>
                        <p class="card-text">${product.categoria}</p>
                    </div>
            </div>
            `
        first_section.appendChild(card);
    });
}, 2000)

    
}

product_card();