function getCart() {
  return JSON.parse(localStorage.getItem('luxeCart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('luxeCart', JSON.stringify(cart));
  updateCartCounter();
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart(cart);
  showToast('Product added to cart');
}

function removeFromCart(productId) {
  const cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  renderCart();
}

function changeQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(cart);
  renderCart();
}

function updateCartCounter() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    el.textContent = count;
  });
}

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!container) return;
  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = '<div class="empty-cart"><h3>Your cart is empty</h3><p>Add some stylish pieces to get started.</p><a href="products.html" class="btn btn-primary">Continue Shopping</a></div>';
    document.getElementById('subtotal').textContent = '$0';
    document.getElementById('total').textContent = '$0';
    return;
  }

  const items = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}" />
        <div style="flex:1;">
          <h4>${product.name}</h4>
          <p>$${product.price}</p>
          <div class="quantity-selector">
            <button onclick="changeQuantity(${product.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${product.id}, 1)">+</button>
          </div>
        </div>
        <div>
          <strong>$${product.price * item.quantity}</strong>
          <button class="btn btn-secondary" onclick="removeFromCart(${product.id})" style="margin-top:.75rem;">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = items;
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  document.getElementById('subtotal').textContent = `$${subtotal}`;
  document.getElementById('total').textContent = `$${subtotal}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQuantity = changeQuantity;
