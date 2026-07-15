/* ============================================================
   DYNAMITIC PERFUME — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Feather Icons ─────────────────────────────────────── */
  if (window.feather) feather.replace();

  /* ── Preloader ─────────────────────────────────────────── */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1800);
  });

  /* ── Navbar scroll effect ───────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveNav();
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ── Active nav link on scroll ──────────────────────────── */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['hero','collections','best-sellers','why-choose','new-arrivals','reviews','about','contact'];
  function updateActiveNav() {
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').replace('#','');
      link.classList.toggle('active', href === current);
    });
  }

  /* ── Mobile hamburger ───────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksEl.classList.toggle('open');
  });
  navLinksEl.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksEl.classList.remove('open');
    });
  });

  /* ── Search toggle ──────────────────────────────────────── */
  const searchToggle  = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose   = document.getElementById('searchClose');
  const searchInput   = document.getElementById('searchInput');
  searchToggle.addEventListener('click', () => {
    searchOverlay.classList.add('open');
    setTimeout(() => searchInput.focus(), 300);
  });
  searchClose.addEventListener('click', () => searchOverlay.classList.remove('open'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') searchOverlay.classList.remove('open');
  });

  /* ── Cart ────────────────────────────────────────────────── */
  const cartSidebar  = document.getElementById('cartSidebar');
  const cartOverlay  = document.getElementById('cartOverlay');
  const cartToggle   = document.getElementById('cartToggle');
  const cartClose    = document.getElementById('cartClose');
  const cartItemsEl  = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartCountEl  = document.getElementById('cartCount');
  const cartTotalEl  = document.getElementById('cartTotal');

  let cart = [];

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

  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  const shopNowCart = document.getElementById('shopNowCart');
  if (shopNowCart) shopNowCart.addEventListener('click', closeCart);

  function renderCart() {
    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <i data-feather="shopping-bag"></i>
          <p>Your cart is empty</p>
          <a href="#best-sellers" class="btn-gold" id="shopNowCart">Shop Now</a>
        </div>`;
      cartFooterEl.style.display = 'none';
      cartCountEl.classList.remove('visible');
    } else {
      let html = '';
      let total = 0;
      cart.forEach((item, idx) => {
        total += item.price;
        html += `
          <div class="cart-item-row">
            <div class="cart-item-visual">${item.name[0]}</div>
            <div class="cart-item-details">
              <h5>${item.name}</h5>
              <span>PKR ${item.price.toLocaleString()}</span>
            </div>
            <button class="cart-item-remove" data-idx="${idx}">✕ Remove</button>
          </div>`;
      });
      cartItemsEl.innerHTML = html;
      cartFooterEl.style.display = 'flex';
      cartTotalEl.textContent = `PKR ${total.toLocaleString()}`;
      cartCountEl.textContent = cart.length;
      cartCountEl.classList.add('visible');

      // Remove buttons
      cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          cart.splice(parseInt(btn.dataset.idx), 1);
          renderCart();
          if (window.feather) feather.replace();
        });
      });
    }
    if (window.feather) feather.replace();
  }

  function addToCart(name, price) {
    cart.push({ name, price: parseInt(price) });
    renderCart();
    showToast(`${name} added to cart`);
  }

  // Add to cart buttons
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.name, btn.dataset.price);
    });
  });

  /* ── Toast ───────────────────────────────────────────────── */
  const toast    = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer;
  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    if (window.feather) feather.replace();
  }

  /* ── Hero Particles ─────────────────────────────────────── */
  const heroParticles = document.getElementById('heroParticles');
  if (heroParticles) {
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        bottom: ${Math.random() * 40}%;
        width: ${2 + Math.random() * 3}px;
        height: ${2 + Math.random() * 3}px;
        animation-duration: ${4 + Math.random() * 8}s;
        animation-delay: ${Math.random() * 6}s;
      `;
      heroParticles.appendChild(p);
    }
  }

  /* ── Hero Sparkles ──────────────────────────────────────── */
  const heroSparkles = document.getElementById('heroSparkles');
  if (heroSparkles) {
    const positions = [
      [80,-30],[130,40],[160,-10],[-20,60],[100,100],[-30,20],[200,30],
      [60,-60],[180,70],[-10,90],[150,110],[220,-20]
    ];
    positions.forEach(([x,y], i) => {
      const s = document.createElement('div');
      s.className = 'sparkle';
      s.style.cssText = `
        left: calc(50% + ${x}px);
        top: calc(50% + ${y}px);
        width: ${4 + (i % 3) * 2}px;
        height: ${4 + (i % 3) * 2}px;
        animation-duration: ${2 + Math.random() * 3}s;
        animation-delay: ${Math.random() * 2.5}s;
      `;
      heroSparkles.appendChild(s);
    });
  }

  /* ── Arrivals Slider ────────────────────────────────────── */
  const arrivalsTrack = document.getElementById('arrivalsTrack');
  const arrivalsPrev  = document.getElementById('arrivalsPrev');
  const arrivalsNext  = document.getElementById('arrivalsNext');
  const arrivalsDotsEl = document.getElementById('arrivalsDots');

  if (arrivalsTrack) {
    const cards    = arrivalsTrack.querySelectorAll('.arrival-card');
    let visCount   = getArrivalVisCount();
    let current    = 0;
    const total    = cards.length;

    function getArrivalVisCount() {
      if (window.innerWidth <= 640)  return 1;
      if (window.innerWidth <= 900)  return 2;
      if (window.innerWidth <= 1200) return 3;
      return 5;
    }
    function maxArrivalIndex() { return Math.max(0, total - visCount); }
    function updateArrivals() {
      const cardWidth = arrivalsTrack.parentElement.offsetWidth / visCount;
      arrivalsTrack.style.transform = `translateX(-${current * cardWidth}px)`;
      cards.forEach(c => {
        c.style.minWidth = `calc(${100 / visCount}% - ${20 * (visCount - 1) / visCount}px)`;
        c.style.flexBasis = `calc(${100 / visCount}% - ${20 * (visCount - 1) / visCount}px)`;
      });
      arrivalsDotsEl.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }
    function buildArrivalDots() {
      arrivalsDotsEl.innerHTML = '';
      const dotCount = maxArrivalIndex() + 1;
      for (let i = 0; i < dotCount; i++) {
        const d = document.createElement('div');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => { current = i; updateArrivals(); });
        arrivalsDotsEl.appendChild(d);
      }
    }
    arrivalsPrev.addEventListener('click', () => {
      current = Math.max(0, current - 1);
      updateArrivals();
    });
    arrivalsNext.addEventListener('click', () => {
      current = Math.min(maxArrivalIndex(), current + 1);
      updateArrivals();
    });
    window.addEventListener('resize', () => {
      visCount = getArrivalVisCount();
      current  = Math.min(current, maxArrivalIndex());
      buildArrivalDots();
      updateArrivals();
    });
    buildArrivalDots();
    updateArrivals();
  }

  /* ── Reviews Slider ─────────────────────────────────────── */
  const reviewsTrack   = document.getElementById('reviewsTrack');
  const reviewsDotsEl  = document.getElementById('reviewsDots');
  const reviewsPrevBtn = document.getElementById('reviewsPrev');
  const reviewsNextBtn = document.getElementById('reviewsNext');

  if (reviewsTrack) {
    const reviews   = reviewsTrack.querySelectorAll('.review-card');
    const revTotal  = reviews.length;
    let revCurrent  = 0;

    function buildReviewDots() {
      reviewsDotsEl.innerHTML = '';
      for (let i = 0; i < revTotal; i++) {
        const d = document.createElement('div');
        d.className = 'dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => { revCurrent = i; updateReviews(); });
        reviewsDotsEl.appendChild(d);
      }
    }
    function updateReviews() {
      reviewsTrack.style.transform = `translateX(-${revCurrent * 100}%)`;
      reviewsDotsEl.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === revCurrent);
      });
    }
    reviewsPrevBtn.addEventListener('click', () => {
      revCurrent = (revCurrent - 1 + revTotal) % revTotal;
      updateReviews();
    });
    reviewsNextBtn.addEventListener('click', () => {
      revCurrent = (revCurrent + 1) % revTotal;
      updateReviews();
    });
    buildReviewDots();

    // Auto-advance reviews
    setInterval(() => {
      revCurrent = (revCurrent + 1) % revTotal;
      updateReviews();
    }, 5000);
  }

  /* ── Newsletter ─────────────────────────────────────────── */
  const newsletterBtn     = document.getElementById('newsletterBtn');
  const newsletterEmail   = document.getElementById('newsletterEmail');
  const newsletterSuccess = document.getElementById('newsletterSuccess');
  const newsletterForm    = newsletterEmail?.parentElement;

  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
      const val = newsletterEmail.value.trim();
      if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newsletterEmail.style.borderColor = '#e55';
        setTimeout(() => newsletterEmail.style.borderColor = '', 1500);
        return;
      }
      newsletterForm.style.display = 'none';
      newsletterSuccess.classList.add('visible');
      if (window.feather) feather.replace();
      showToast('You\'ve been subscribed!');
    });
    newsletterEmail.addEventListener('keydown', e => {
      if (e.key === 'Enter') newsletterBtn.click();
    });
  }

  /* ── Scroll Reveal ──────────────────────────────────────── */
  const revealEls = document.querySelectorAll(
    '.section-header, .collection-card, .product-card, .why-card, .arrival-card, .review-card, .about-text, .about-stats, .newsletter-inner, .footer-brand, .footer-col'
  );
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    if (i % 5 === 1) el.classList.add('reveal-delay-1');
    if (i % 5 === 2) el.classList.add('reveal-delay-2');
    if (i % 5 === 3) el.classList.add('reveal-delay-3');
    if (i % 5 === 4) el.classList.add('reveal-delay-4');
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── Animated Counters ──────────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num');
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }
    }, duration / steps);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => counterObserver.observe(el));

  /* ── Smooth scroll for nav anchors ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
      }
    });
  });

  /* ── Feather re-replace after dynamic render ────────────── */
  setTimeout(() => { if (window.feather) feather.replace(); }, 100);

});
