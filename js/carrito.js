let cart =
JSON.parse(localStorage.getItem("cart")) || [];

const cartItems =
document.getElementById("cart-items");

const cartTotal =
document.getElementById("cart-total");

function renderCart(){

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {

    total += item.price;

    cartItems.innerHTML += `

      <div class="cart-item">

        <img src="${item.image}">

        <div class="cart-item-info">

          <h3>${item.name}</h3>

          <p>$${item.price}</p>

          <button class="remove-btn"
            onclick="removeItem(${index})">

            Eliminar

          </button>

        </div>

      </div>

    `;

  });

  cartTotal.textContent = total;

}

function removeItem(index){

  cart.splice(index, 1);

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  renderCart();

}

renderCart();