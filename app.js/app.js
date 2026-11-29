const vegburger = document.getElementById('vegburger')
const nav = document.getElementById('nav')

vegburger.addEventListener('click', function (event) {
    nav.classList.toggle('menu-active')
    vegburger.classList.toggle('fi-align-justify')
    vegburger.classList.toggle('fi-arrow-left')
})

// ez általában egy backendről jön

const products = [
    {
        name: 'Málna',
        picture: '../img/malna.jpg',
        description: 'Kézzel termelt egészség',
        price: 3800,
        inStock: 
        <a href= "Kosárba"></a>
    },
    {
        name: 'Eper',
        picture: '../img/eper.jpg',
        description: 'Kézzel termelt egészség',
        price: 4000,
        inStock: true
    },
    {
        name: 'Áfonya',
        picture: '../img/afonya.jpg',
        description: 'Kézzel termelt egészség',
        price: 4000,
        inStock: true
    }
]

const productsSection = document.getElementById ('products')

productsSection.innerHTML = `<div>
    <h2>${products[0].name}</h2>
    <p>${products[0].description}</p>
    <img src="../img /${products[0].picture}">
    <h3>${products[0].price} Ft</h3>
</div>`