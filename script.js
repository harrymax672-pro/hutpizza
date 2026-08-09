let cart = [];

function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      qty: 1
    });
  }

  updateCart();

  alert(name + " added to cart!");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {

    total += item.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div>₹${item.price} × ${item.qty}</div>

          <button class="remove-btn"
            onclick="removeFromCart(${index})">
            Remove
          </button>
        </div>
      </div>
    `;
  });

  cartCount.innerText = count;
  cartTotal.innerText = total;
}

function openCart() {
  document.getElementById("cartPanel").classList.add("open");
}

function closeCart() {
  document.getElementById("cartPanel").classList.remove("open");
}

function checkoutWhatsApp() {

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  let message = "🍕 *New Pizza Order*%0A%0A";
  let total = 0;

  cart.forEach(item => {
    message +=
      "• " + item.name +
      " x" + item.qty +
      " - ₹" + (item.price * item.qty) +
      "%0A";

    total += item.price * item.qty;
  });

  message += "%0A💰 *Total: ₹" + total + "*";
  message += "%0A%0APlease confirm my order.";

  window.open(
    "https://wa.me/918128177882?text=" + message,
    "_blank"
  );
}
