const CART_KEY = "myCart";

function loadCart() {
  const saved = localStorage.getItem(CART_KEY);
  return saved ? JSON.parse(saved) : {};
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function displayCart() {
  const cart = loadCart();
  const container = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");

  if (!container || !totalElement) return;

  container.innerHTML = "";

  if (Object.keys(cart).length === 0) {
    container.innerHTML = "<p>Tu carrito está vacío.</p>";
    totalElement.textContent = "0.00";
    return;
  }

  let total = 0;

  Object.keys(cart).forEach(id => {
    const item = cart[id];
    const subTotal = item.price * item.qty;
    total += subTotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <div>
        <span>${item.name}</span>
        <div class="cart-item-qty">
          <button data-id="${id}" data-action="minus" class="btn-cart">–</button>
          <span>${item.qty}</span>
          <button data-id="${id}" data-action="plus" class="btn-cart">+</button>
        </div>
      </div>
      <div>
        <span class="cart-item-price">$${subTotal.toFixed(2)}</span>
        <button data-id="${id}" class="btn-cart remove">Eliminar</button>
      </div>
    `;

    container.appendChild(div);
  });

  totalElement.textContent = total.toFixed(2);

  document.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const cart = loadCart();
      if (!cart[id]) return;

      if (action === "minus" && cart[id].qty > 1) {
        cart[id].qty--;
      } else if (action === "plus") {
        cart[id].qty++;
      }

      saveCart(cart);
      displayCart();
    });
  });

  document.querySelectorAll(".btn-cart.remove").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const cart = loadCart();
      delete cart[id];
      saveCart(cart);
      displayCart();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  displayCart();
});