const products = [

  {
    id:1,
    name:"Mazo de misiones: Marine",
    category:"Mazo",
    price:8000,

    image:
    "https://dojiw2m9tvv09.cloudfront.net/16153/product/M_https-trade-games-workshop-com-assets-2025-05-03050199059-spachapterapprovedmissionpack032598.jpg?56&t=1779645305",

    description:"Mazo de misiones Marine en español"
  },

  {
    id:2,
    name:"Mazo de misiones: Crusade",
    category:"Mazo",
    price:8000,

    image:
    "https://dojiw2m9tvv09.cloudfront.net/16153/product/M_https___trade-games-workshop-com_assets_2021_11_60040199139_engcrusademissionpackcatastrophe014570.jpg?56&t=1779646865",

    description:"Mazo de misiones Crusade en español"
  },

  {
    id:3,
    name:"Set de pinturas",
    category:"Mesa",
    price:15000,

    image:
    "https://dojiw2m9tvv09.cloudfront.net/16153/product/M_https-trade-games-workshop-com-assets-2023-07-52170199001-wh40kpaintandtoolset078965.jpg?56&t=1779646864",

    description:"Set de pinturas Marine"
  },

  {
    id:4,
    name:"Dado",
    category:"Accesorio",
    price:1000,

    image:
    "https://dojiw2m9tvv09.cloudfront.net/16153/product/M_99220199060_scatterdice014236.jpg?56&t=1779646865",

    description:"Dado de acciones blanco"
  }

];

const productsGrid =
document.getElementById("products-grid");

function renderProducts(items){

  productsGrid.innerHTML = "";

  items.forEach(product => {

    productsGrid.innerHTML += `

      <div class="product-card">

        <img src="${product.image}">

        <div class="product-info">

          <h3>${product.name}</h3>

          <p>${product.description}</p>

          <div class="price">
            $${product.price}
          </div>

          <button class="add-cart"
            onclick="addToCart(${product.id})">

            Agregar al carrito

          </button>

        </div>

      </div>

    `;

  });

}

const categoriaURL =
    obtenerCategoriaURL();

if (
    categoriaURL &&
    categoriaURL !== "all"
) {

    const filtrados =
        products.filter(
            product =>
                product.category === categoriaURL
        );

    renderProducts(filtrados);

} else {

    renderProducts(products);

}

function filterProducts(category, element){

  document
  .querySelectorAll(".category-buttons button")
  .forEach(btn => btn.classList.remove("active"));

  element.classList.add("active");

  if(category === "all"){
    renderProducts(products);
  }
  else{

    const filtered =
    products.filter(product =>
      product.category === category
    );

    renderProducts(filtered);

  }

}

function addToCart(id){

  const product =
  products.find(p => p.id === id);

  let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  updateCartCount();

}

function updateCartCount(){

  let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

  document.getElementById("cart-count")
  .textContent = cart.length;

}

updateCartCount();

function obtenerCategoriaURL() {

    const parametros =
        new URLSearchParams(window.location.search);

    return parametros.get("categoria");

}

