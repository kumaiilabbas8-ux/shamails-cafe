(() => {
  const navHTML = `
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <nav id="navbar" role="navigation" aria-label="Main navigation">
      <a href="index.html" class="logo" aria-label="Shamail's Cafe Home">Shamail's <span>Cafe</span></a>
      <ul class="nav-links" id="navLinks" role="menubar">
        <li role="none"><a href="index.html" role="menuitem">Home</a></li>
        <li role="none"><a href="menu.html" role="menuitem">Menu</a></li>
        <li role="none"><a href="gallery.html" role="menuitem">Gallery</a></li>
        <li role="none"><a href="contact.html" role="menuitem">Contact</a></li>
        <li role="none"><a href="order.html" class="nav-cta" role="menuitem"><i class="fas fa-bag-shopping"></i> Order</a></li>
        <li role="none"><a href="reservations.html" class="nav-cta" role="menuitem"><i class="fas fa-calendar-check"></i> Reserve</a></li>
      </ul>
      <button class="hamburger" id="hamburger" aria-label="Toggle navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </nav>
  `;

  const footerHTML = `
    <footer role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="footer-logo">Shamail's Cafe</div>
            <p>Brewing happiness, one cup at a time. Nestled in the heart of the neighborhood since 2020.</p>
            <form class="footer-newsletter" id="newsletterForm" aria-label="Newsletter signup">
              <input type="email" placeholder="Your email" aria-label="Email for newsletter" required>
              <button type="submit" class="btn btn-primary btn-sm"><i class="fas fa-paper-plane"></i></button>
            </form>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <a href="menu.html">Our Menu</a>
            <a href="gallery.html">Gallery</a>
            <a href="order.html">Order Online</a>
            <a href="reservations.html">Reservations</a>
          </div>
          <div class="footer-col">
            <h4>Visit Us</h4>
            <p>42 Brew Street</p>
            <p>Coffeeville, CV 10001</p>
            <p>(555) 123-4567</p>
            <p>hello@shamailscafe.com</p>
          </div>
          <div class="footer-col">
            <h4>Hours</h4>
            <p>Mon – Fri: 7am – 7pm</p>
            <p>Sat – Sun: 8am – 8pm</p>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2026 Shamail's Cafe. Brewed with love.</p>
        </div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function toggleNav(forceClose = false) {
    const isOpen = navLinks.classList.contains('open');
    if (forceClose && !isOpen) return;
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', !isOpen);
    document.body.style.overflow = !isOpen ? 'hidden' : '';
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => toggleNav());

    navLinks.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') toggleNav(true);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) toggleNav(true);
    });
  }

  const navbar = document.getElementById('navbar');
  if (navbar) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          navbar.classList.toggle('scrolled', window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  const activePage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === activePage || (activePage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

  const backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(backToTop);

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        backToTop.classList.toggle('visible', window.scrollY > 400);
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value.trim()) {
        input.value = '';
        input.placeholder = 'Thanks for subscribing!';
        setTimeout(() => {
          input.placeholder = 'Your email';
        }, 3000);
      }
    });
  }

  const heroParticles = document.getElementById('heroParticles');
  if (heroParticles) {
    for (let i = 0; i < 15; i++) {
      const p = document.createElement('div');
      p.className = 'hero-particle';
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${15 + Math.random() * 20}s`;
      p.style.animationDelay = `${Math.random() * 15}s`;
      p.style.width = p.style.height = `${3 + Math.random() * 5}px`;
      heroParticles.appendChild(p);
    }
  }
})();
