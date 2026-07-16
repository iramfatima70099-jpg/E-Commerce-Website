const products = [
  { id: 1, name: 'Velvet Jacket', category: 'Outerwear', price: 89, originalPrice: 120, rating: 4.8, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'], description: 'A polished velvet jacket with a smooth finish and standout silhouette.', featured: true, bestSeller: false },
  { id: 2, name: 'Silk Dress', category: 'Dresses', price: 74, originalPrice: 99, rating: 4.7, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80'], description: 'Flowing silk dress designed for comfort, movement, and evening elegance.', featured: true, bestSeller: true },
  { id: 3, name: 'Minimal Tote', category: 'Bags', price: 58, originalPrice: 80, rating: 4.6, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80'], description: 'A modern tote bag with thoughtful storage and refined finishing.', featured: true, bestSeller: true },
  { id: 4, name: 'Leather Loafers', category: 'Footwear', price: 95, originalPrice: 130, rating: 4.9, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'], description: 'Comfort-led leather loafers with a sculpted profile and soft cushioning.', featured: false, bestSeller: true },
  { id: 5, name: 'Contour Bag', category: 'Bags', price: 42, originalPrice: 60, rating: 4.4, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'], description: 'Compact contour bag with polished texture and everyday practicality.', featured: false, bestSeller: false },
  { id: 6, name: 'Classic Shirt', category: 'Casual', price: 49, originalPrice: 70, rating: 4.5, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'], description: 'A crisp button-down designed for smart casual layering.', featured: true, bestSeller: false },
  { id: 7, name: 'Sculpted Heels', category: 'Footwear', price: 112, originalPrice: 145, rating: 4.8, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'], description: 'Elegant heels with a structured silhouette and premium finish.', featured: false, bestSeller: true },
  { id: 8, name: 'Studio Watch', category: 'Accessories', price: 69, originalPrice: 94, rating: 4.6, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'], description: 'Minimal watch with a matte case and refined bracelet design.', featured: false, bestSeller: false },
  { id: 9, name: 'Linen Set', category: 'Casual', price: 63, originalPrice: 88, rating: 4.7, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80'], description: 'Lightweight linen set designed for relaxed luxury and all-day comfort.', featured: false, bestSeller: true },
  { id: 10, name: 'Glow Earrings', category: 'Accessories', price: 34, originalPrice: 48, rating: 4.3, image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80'], description: 'Statement earrings with glowing detail and sleek finish.', featured: false, bestSeller: false },
  { id: 11, name: 'Trench Coat', category: 'Outerwear', price: 108, originalPrice: 140, rating: 4.9, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'], description: 'A timeless trench coat tailored for layering in every season.', featured: false, bestSeller: true },
  { id: 12, name: 'Cloud Sneakers', category: 'Footwear', price: 54, originalPrice: 76, rating: 4.5, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80', images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'], description: 'Soft, breathable sneakers for everyday movement and comfort.', featured: false, bestSeller: false }
];

function renderProducts(containerId, filter = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filtered = [...products];
  if (filter.featured) filtered = filtered.filter(p => p.featured);
  if (filter.bestSeller) filtered = filtered.filter(p => p.bestSeller);
  if (filter.search) filtered = filtered.filter(p => p.name.toLowerCase().includes(filter.search.toLowerCase()) || p.category.toLowerCase().includes(filter.search.toLowerCase()));
  if (filter.category && filter.category !== 'all') filtered = filtered.filter(p => p.category === filter.category);
  if (filter.price && filter.price !== 'all') {
    if (filter.price === 'under50') filtered = filtered.filter(p => p.price < 50);
    if (filter.price === '50to100') filtered = filtered.filter(p => p.price >= 50 && p.price <= 100);
    if (filter.price === 'over100') filtered = filtered.filter(p => p.price > 100);
  }
  if (filter.sort === 'low') filtered.sort((a,b) => a.price - b.price);
  if (filter.sort === 'high') filtered.sort((a,b) => b.price - a.price);

  container.innerHTML = filtered.map(product => `
    <article class="product-card">
      <span class="badge">Sale</span>
      <button class="wishlist-btn" aria-label="add to wishlist">♡</button>
      <img class="product-image" src="${product.image}" alt="${product.name}" />
      <div class="product-meta">
         <span>${product.category}</span>
         <span class="rating">★ ${product.rating}</span>
      </div>
      <h3>${product.name}</h3>
      <div class="price-row">
         <span class="original-price">$${product.originalPrice}</span>
         <span class="discount-price">$${product.price}</span>
      </div>
      <div class="product-actions">
         <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
         <a href="product.html?id=${product.id}" class="btn btn-secondary">View Details</a>
      </div>
    </article>
  `).join('');
}

function getProductById(id) {
  return products.find(product => product.id === Number(id));
}

function renderProductDetail() {
  const container = document.getElementById('product-detail-layout');
  if (!container) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = getProductById(id);
  if (!product) {
    container.innerHTML = '<p>Product not found.</p>';
    return;
  }
  container.innerHTML = `
    <div class="detail-images">
      <img class="detail-main-img" src="${product.images[0]}" alt="${product.name}" id="mainImage" />
      <div class="detail-thumbs">
        ${product.images.map((image, index) => `<img src="${image}" alt="${product.name} ${index + 1}" class="${index === 0 ? 'active' : ''}" onclick="changeImage('${image}', this)">`).join('')}
      </div>
    </div>
    <div>
      <p class="eyebrow">Featured Product</p>
      <h1>${product.name}</h1>
      <p>${product.description}</p>
      <div class="price-row">
        <span class="original-price">$${product.originalPrice}</span>
        <span class="discount-price">$${product.price}</span>
      </div>
      <div class="rating">★ ${product.rating}</div>
      <h3>Choose Size</h3>
      <div class="size-options">
        <button>XS</button>
        <button class="active">S</button>
        <button>M</button>
        <button>L</button>
      </div>
      <h3>Choose Color</h3>
      <div class="color-options">
        <button class="active">Black</button>
        <button>Ivory</button>
        <button>Rose</button>
      </div>
      <div class="quantity-selector">
        <button onclick="updateQty(-1)">-</button>
        <span id="quantity">1</span>
        <button onclick="updateQty(1)">+</button>
      </div>
      <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>
  `;
}

function changeImage(src, thumb) {
  document.getElementById('mainImage').src = src;
  document.querySelectorAll('.detail-thumbs img').forEach(img => img.classList.remove('active'));
  thumb.classList.add('active');
}

let quantity = 1;
function updateQty(delta) {
  quantity = Math.max(1, quantity + delta);
  const qtyEl = document.getElementById('quantity');
  if (qtyEl) qtyEl.textContent = quantity;
}

window.changeImage = changeImage;
window.updateQty = updateQty;
