// carrito.js (en Inicio.html y menu.html)

const CART_KEY = "myCart";

let cart = loadCart();

function loadCart() {
  const saved = localStorage.getItem(CART_KEY);
  return saved ? JSON.parse(saved) : {};
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function updateCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalContainer = document.getElementById("cart-total");

  if (!cartItemsContainer || !cartTotalContainer) return;

  cartItemsContainer.innerHTML = "";

  let total = 0;

  Object.keys(cart).forEach(id => {
    const item = cart[id];
    const subTotal = item.price * item.qty;
    total += subTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      ${item.name} (${item.qty} × $${item.price.toFixed(2)}) = $${subTotal.toFixed(2)}
      <button data-id="${id}" class="btn-remove">Eliminar</button>
      <button data-id="${id}" class="btn-minus">–</button>
      <button data-id="${id}" class="btn-plus">+</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotalContainer.textContent = total.toFixed(2);

  document.querySelectorAll(".btn-remove").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      delete cart[id];
      saveCart();
      updateCart();
    };
  });

  document.querySelectorAll(".btn-minus").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      if (cart[id] && cart[id].qty > 1) {
        cart[id].qty--;
        saveCart();
        updateCart();
      }
    };
  });

  document.querySelectorAll(".btn-plus").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.id;
      if (cart[id]) {
        cart[id].qty++;
        saveCart();
        updateCart();
      }
    };
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Añadir al carrito desde Inicio.html y menú.html
  document.querySelectorAll("[data-id][data-price][data-name]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const price = Number(btn.dataset.price);
      const name = btn.dataset.name;

      const qtyInput = btn.parentElement.querySelector(".qty-input");
      const qty = qtyInput ? Number(qtyInput.value) : 1;

      if (!cart[id]) {
        cart[id] = { id, name, price, qty };
      } else {
        cart[id].qty += qty;
      }

      saveCart();
      updateCart();
    });
  });

  updateCart();
});