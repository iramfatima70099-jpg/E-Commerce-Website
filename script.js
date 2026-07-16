document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 700);
  }

  updateCartCounter();

  if (document.getElementById('featured-products-grid')) {
    renderProducts('featured-products-grid', { featured: true });
  }
  if (document.getElementById('best-sellers-grid')) {
    renderProducts('best-sellers-grid', { bestSeller: true });
  }
  if (document.getElementById('products-grid')) {
    renderProducts('products-grid');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');

    const applyFilters = () => renderProducts('products-grid', {
      search: searchInput?.value || '',
      category: categoryFilter?.value || 'all',
      price: priceFilter?.value || 'all',
      sort: sortFilter?.value || 'default'
    });

    searchInput?.addEventListener('input', applyFilters);
    categoryFilter?.addEventListener('change', applyFilters);
    priceFilter?.addEventListener('change', applyFilters);
    sortFilter?.addEventListener('change', applyFilters);
  }

  renderProductDetail();
  renderCart();

  const heroSlides = document.querySelectorAll('.hero-slide');
  let currentSlide = 0;
  if (heroSlides.length) {
    setInterval(() => {
      heroSlides.forEach(slide => slide.classList.remove('active'));
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add('active');
    }, 5000);
  }

  const toggle = document.getElementById('themeToggle');
  toggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });

  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.scrollY > 400 ? 'grid' : 'none';
  });
  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const popupModal = document.getElementById('popupModal');
  const closeModal = document.getElementById('closeModal');
  const modalSubscribe = document.getElementById('modalSubscribe');
  setTimeout(() => popupModal?.classList.add('open'), 1800);
  closeModal?.addEventListener('click', () => popupModal?.classList.remove('open'));
  modalSubscribe?.addEventListener('click', () => {
    showToast('Thanks for subscribing!');
    popupModal?.classList.remove('open');
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Newsletter signup successful!');
    newsletterForm.reset();
  });

  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!name || !email) {
      showToast('Please fill in your details');
      return;
    }
    showToast('Message sent successfully');
    contactForm.reset();
  });

  const checkoutBtn = document.getElementById('checkoutBtn');
  checkoutBtn?.addEventListener('click', () => {
    showToast('Checkout demo completed');
  });

  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    let value = 0;
    const increment = target / 80;
    const tick = () => {
      value += increment;
      if (value < target) {
        counter.textContent = `${Math.ceil(value)}`;
        requestAnimationFrame(tick);
      } else {
        counter.textContent = target;
      }
    };
    tick();
  });
});
