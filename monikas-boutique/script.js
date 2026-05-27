/* =============================================
   MONIKA'S BOUTIQUE – script.js
   Vanilla JavaScript – all interactions
   ============================================= */

/* =============================================
   1. LOADER
   ============================================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 1600);
});

/* =============================================
   2. NAVBAR – scroll + active + hamburger
   ============================================= */
const navbar    = document.getElementById('navbar');
const navLinks  = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');

// Sticky shadow on scroll
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  highlightNav();
  toggleBackTop();
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav link on scroll
function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

/* =============================================
   3. DARK MODE TOGGLE
   ============================================= */
const darkToggle = document.getElementById('darkToggle');
const darkIcon   = document.getElementById('darkIcon');

// Persist preference
if (localStorage.getItem('darkMode') === 'on') {
  document.body.classList.add('dark-mode');
  darkIcon.className = 'fas fa-sun';
}

darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  darkIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  localStorage.setItem('darkMode', isDark ? 'on' : 'off');
});

/* =============================================
   4. PRODUCTS DATA + RENDER
   ============================================= */
const products = [
  {
    id: 1, name: 'Banarasi Silk Saree', price: '₹8,499', oldPrice: '₹11,000',
    rating: 5, reviews: 128, badge: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&q=80'
  },
  {
    id: 2, name: 'Floral Anarkali Kurti', price: '₹2,199', oldPrice: '₹3,200',
    rating: 4, reviews: 87, badge: 'New',
    img: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&q=80'
  },
  {
    id: 3, name: 'Embroidered Lehenga', price: '₹14,999', oldPrice: '₹20,000',
    rating: 5, reviews: 56, badge: 'Exclusive',
    img: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&q=80'
  },
  {
    id: 4, name: 'Designer Party Dress', price: '₹4,799', oldPrice: '₹6,500',
    rating: 4, reviews: 43, badge: null,
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80'
  },
  {
    id: 5, name: 'Chanderi Silk Dupatta', price: '₹1,299', oldPrice: '₹1,800',
    rating: 5, reviews: 34, badge: 'New',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80'
  },
  {
    id: 6, name: 'Kundan Necklace Set', price: '₹5,499', oldPrice: '₹7,000',
    rating: 4, reviews: 62, badge: null,
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80'
  },
  {
    id: 7, name: 'Boho Tote Handbag', price: '₹3,199', oldPrice: '₹4,200',
    rating: 4, reviews: 29, badge: 'Trending',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80'
  },
  {
    id: 8, name: 'Georgette Palazzo Set', price: '₹2,899', oldPrice: '₹3,800',
    rating: 5, reviews: 75, badge: 'New',
    img: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500&q=80'
  }
];

function renderStars(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    `<i class="${i < rating ? 'fas' : 'far'} fa-star"></i>`
  ).join('');
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card reveal" data-id="${p.id}">
      <div class="product-img">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist" aria-label="Wishlist"><i class="far fa-heart"></i></button>
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-stars">${renderStars(p.rating)}<span>(${p.reviews})</span></div>
        <p class="product-price">${p.price} <del>${p.oldPrice}</del></p>
        <button class="btn-cart" onclick="addToCart(${p.id})">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');

  // Trigger reveal for newly injected cards
  observeReveal();
}

renderProducts();

/* =============================================
   5. CART
   ============================================= */
let cart = [];

const cartBtn     = document.getElementById('cartBtn');
const cartClose   = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartCount   = document.getElementById('cartCount');

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(productId) {
  const product  = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  openCart();

  // Pulse animation on cart icon
  cartBtn.classList.add('pulse');
  setTimeout(() => cartBtn.classList.remove('pulse'), 500);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

// Make functions global
window.addToCart    = addToCart;
window.removeFromCart = removeFromCart;

function updateCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const num = parseInt(item.price.replace(/[^0-9]/g, ''));
    return sum + num * item.qty;
  }, 0);

  // Update badge
  cartCount.textContent = totalItems;
  cartCount.classList.toggle('visible', totalItems > 0);
  document.getElementById('cartItemCount').textContent = `(${totalItems})`;

  // Render items
  const cartItemsEl = document.getElementById('cartItems');
  const cartFooter  = document.getElementById('cartFooter');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Your bag is empty</p></div>`;
    cartFooter.style.display = 'none';
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" /></div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p class="cart-item-price">${item.price} × ${item.qty}</p>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
            <i class="fas fa-trash-alt"></i> Remove
          </button>
        </div>
      </div>
    `).join('');
    cartFooter.style.display = 'block';
    document.getElementById('cartTotal').textContent = `₹${totalPrice.toLocaleString('en-IN')}`;
  }
}

/* =============================================
   6. TESTIMONIALS CAROUSEL
   ============================================= */
const testimonials = [
  {
    text: "I found my dream saree at Monika's Boutique. The quality is absolutely stunning and the staff was incredibly helpful. A truly luxurious experience!",
    author: 'Priya Sharma', location: 'Chennai', stars: 5
  },
  {
    text: "The designer lehenga I ordered was beyond beautiful. Every detail was perfect. Monika's Boutique has become my go-to for all special occasions.",
    author: 'Riya Patel', location: 'Hyderabad', stars: 5
  },
  {
    text: "Exquisite collection, outstanding craftsmanship, and prompt delivery. I wore a kurti from here to a party and received so many compliments!",
    author: 'Ananya Reddy', location: 'Bangalore', stars: 5
  },
  {
    text: "The jewelry collection is absolutely divine. Bought a kundan necklace and it elevated my entire look. Highly recommend Monika's Boutique!",
    author: 'Meera Krishnan', location: 'Nellore', stars: 5
  }
];

let currentSlide = 0;

function renderTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dots  = document.getElementById('carouselDots');
  if (!track) return;

  track.innerHTML = testimonials.map(t => `
    <div class="testimonial-slide">
      <div class="testimonial-card">
        <div class="testimonial-stars">${renderStars(t.stars)}</div>
        <p class="testimonial-text">${t.text}</p>
        <div class="testimonial-author">
          <strong>${t.author}</strong>
          <span>${t.location}</span>
        </div>
      </div>
    </div>
  `).join('');

  dots.innerHTML = testimonials.map((_, i) =>
    `<button class="carousel-dot ${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="Slide ${i+1}"></button>`
  ).join('');

  dots.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.idx)));
  });
}

function goToSlide(n) {
  currentSlide = (n + testimonials.length) % testimonials.length;
  document.getElementById('testimonialsTrack').style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((d, i) =>
    d.classList.toggle('active', i === currentSlide)
  );
}

document.getElementById('prevBtn')?.addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('nextBtn')?.addEventListener('click', () => goToSlide(currentSlide + 1));

// Auto-advance
setInterval(() => goToSlide(currentSlide + 1), 5000);

renderTestimonials();

/* =============================================
   7. GALLERY LIGHTBOX
   ============================================= */
const galleryItems  = document.querySelectorAll('.gallery-item');
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');
let currentGallery  = 0;
const gallerySrcs   = [...galleryItems].map(el => el.dataset.src);

galleryItems.forEach((item, idx) => {
  item.addEventListener('click', () => openLightbox(idx));
});

function openLightbox(idx) {
  currentGallery   = idx;
  lightboxImg.src  = gallerySrcs[idx];
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
function lightboxMove(dir) {
  currentGallery = (currentGallery + dir + gallerySrcs.length) % gallerySrcs.length;
  lightboxImg.src = gallerySrcs[currentGallery];
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => lightboxMove(-1));
lightboxNext.addEventListener('click', () => lightboxMove(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')       closeLightbox();
  if (e.key === 'ArrowLeft')    lightboxMove(-1);
  if (e.key === 'ArrowRight')   lightboxMove(1);
});

/* =============================================
   8. CONTACT FORM VALIDATION
   ============================================= */
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  // Name
  const fname = document.getElementById('fname');
  const fnameErr = document.getElementById('fnameErr');
  if (!fname.value.trim()) {
    fnameErr.textContent = 'Please enter your name.';
    valid = false;
  } else { fnameErr.textContent = ''; }

  // Email
  const femail = document.getElementById('femail');
  const femailErr = document.getElementById('femailErr');
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(femail.value.trim())) {
    femailErr.textContent = 'Please enter a valid email.';
    valid = false;
  } else { femailErr.textContent = ''; }

  // Subject
  const fsubject = document.getElementById('fsubject');
  const fsubjectErr = document.getElementById('fsubjectErr');
  if (!fsubject.value.trim()) {
    fsubjectErr.textContent = 'Please enter a subject.';
    valid = false;
  } else { fsubjectErr.textContent = ''; }

  // Message
  const fmessage = document.getElementById('fmessage');
  const fmessageErr = document.getElementById('fmessageErr');
  if (fmessage.value.trim().length < 10) {
    fmessageErr.textContent = 'Message must be at least 10 characters.';
    valid = false;
  } else { fmessageErr.textContent = ''; }

  if (valid) {
    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    setTimeout(() => {
      document.getElementById('formSuccess').textContent = '✓ Thank you! We\'ll get back to you soon.';
      this.reset();
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    }, 1200);
  }
});

/* =============================================
   9. NEWSLETTER FORM
   ============================================= */
document.getElementById('newsletterForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const msg = document.getElementById('newsletterMsg');
  msg.textContent = '✓ You\'re subscribed! Welcome to the family.';
  this.reset();
  setTimeout(() => { msg.textContent = ''; }, 4000);
});

/* =============================================
   10. BACK TO TOP
   ============================================= */
const backTop = document.getElementById('backTop');
function toggleBackTop() {
  backTop.classList.toggle('show', window.scrollY > 400);
}
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =============================================
   11. SCROLL REVEAL
   ============================================= */
function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

observeReveal();

/* =============================================
   12. WISHLIST TOGGLE
   ============================================= */
document.addEventListener('click', e => {
  const btn = e.target.closest('.product-wishlist');
  if (!btn) return;
  btn.classList.toggle('wished');
  const icon = btn.querySelector('i');
  icon.className = btn.classList.contains('wished') ? 'fas fa-heart' : 'far fa-heart';
  icon.style.color = btn.classList.contains('wished') ? '#e05' : '';
});

/* =============================================
   13. FOOTER YEAR
   ============================================= */
document.getElementById('year').textContent = new Date().getFullYear();

/* =============================================
   14. SMOOTH SCROLL for anchor links
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
