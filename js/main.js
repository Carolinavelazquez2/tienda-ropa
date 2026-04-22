// ── CARRITO ──
    let cartItems = 0;
    const cartCount = document.getElementById('cartCount');

    function addToCart(btn, name) {
      cartItems++;
      cartCount.textContent = cartItems;
      cartCount.classList.remove('hidden');
      cartCount.classList.remove('bump');
      void cartCount.offsetWidth; // reflow
      cartCount.classList.add('bump');
      btn.classList.add('adding');
      setTimeout(() => btn.classList.remove('adding'), 350);
      showToast('🛒 ' + name + ' añadido');
    }

    // ── WISHLIST ──
    function toggleWish(btn) {
      const liked = btn.textContent === '❤️';
      btn.textContent = liked ? '🤍' : '❤️';
      btn.classList.add('liked');
      setTimeout(() => btn.classList.remove('liked'), 300);
      if (!liked) showToast('❤️ Guardado en favoritos');
    }

    // ── TOAST ──
    let toastTimer;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
    }

    // ── FILTROS ──
    function setFilter(btn, filter) {
      document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(filter);
    }

    function filterProducts(filter) {
      const cards = document.querySelectorAll('.producto-card');
      cards.forEach(card => {
        const cat = card.dataset.category || '';
        if (filter === 'todos' || cat.includes(filter)) {
          card.removeAttribute('data-hidden');
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    }

    // ── HAMBURGER ──
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      if (isOpen) {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        closeMobileMenu();
      }
    });

    function closeMobileMenu() {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Cerrar menú con Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMobileMenu();
    });

    // ── SCROLL REVEAL ──
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ── CONTADORES ANIMADOS ──
    function animateCounter(el, target, suffix) {
      const duration = 1800;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString('es') + (suffix || '');
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          const suffix = target === 98 ? '%' : target === 24 ? 'h' : '+';
          animateCounter(el, target, suffix);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

    // ── NEWSLETTER ──
    function handleNewsletter(e) {
      e.preventDefault();
      const input = document.getElementById('nlEmail');
      if (input.validity.valid && input.value) {
        showToast('🎉 ¡Suscrito! Bienvenido a Pawky');
        input.value = '';
      } else {
        showToast('⚠️ Introduce un email válido');
        input.focus();
      }
    }