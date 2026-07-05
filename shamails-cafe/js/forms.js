(() => {
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

  function validateField(input) {
    const errorText = input.parentElement.querySelector('.error-text');
    if (!input.hasAttribute('required') && !input.value.trim()) return true;
    if (input.hasAttribute('required') && !input.value.trim()) {
      input.classList.add('error');
      if (errorText) errorText.classList.add('show');
      return false;
    }
    if (input.type === 'email' && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) {
        input.classList.add('error');
        if (errorText) errorText.classList.add('show');
        return false;
      }
    }
    input.classList.remove('error');
    if (errorText) errorText.classList.remove('show');
    return true;
  }

  function setupValidation(form) {
    form.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) validateField(input);
      });
    });
  }

  function validateForm(form) {
    let valid = true;
    form.querySelectorAll('input[required], textarea[required], select[required]').forEach(input => {
      if (!validateField(input)) valid = false;
    });
    return valid;
  }

  // ---------- Contact Form ----------
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    setupValidation(contactForm);

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(contactForm)) return;

      const data = new FormData(contactForm);
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' },
        });
        if (res.ok) {
          contactForm.style.display = 'none';
          contactSuccess.classList.add('show');
        } else {
          throw new Error('Failed to send');
        }
      } catch {
        alert('Something went wrong. Please email us at hello@shamailscafe.com');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  // ---------- Order / Cart ----------
  const menuItems = [
    { name: 'Espresso', price: 3.50, category: 'Coffee' },
    { name: 'Double Espresso', price: 4.50, category: 'Coffee' },
    { name: 'Americano', price: 3.75, category: 'Coffee' },
    { name: 'Latte', price: 4.50, category: 'Coffee' },
    { name: 'Cappuccino', price: 4.00, category: 'Coffee' },
    { name: 'Flat White', price: 4.50, category: 'Coffee' },
    { name: 'Mocha', price: 5.00, category: 'Coffee' },
    { name: 'Cold Brew', price: 4.25, category: 'Coffee' },
    { name: 'Iced Latte', price: 4.75, category: 'Coffee' },
    { name: 'Affogato', price: 5.50, category: 'Coffee' },
    { name: 'Chai Latte', price: 4.50, category: 'Tea' },
    { name: 'Matcha Latte', price: 5.00, category: 'Tea' },
    { name: 'Hot Chocolate', price: 4.00, category: 'Tea' },
    { name: 'Iced Matcha', price: 5.25, category: 'Tea' },
    { name: 'London Fog', price: 4.75, category: 'Tea' },
    { name: 'Matcha Lemonade', price: 5.25, category: 'Tea' },
    { name: 'Berry Hibiscus Tea', price: 4.25, category: 'Tea' },
    { name: 'Seasonal Special', price: 5.50, category: 'Tea' },
    { name: 'Butter Croissant', price: 3.75, category: 'Food' },
    { name: 'Blueberry Muffin', price: 3.50, category: 'Food' },
    { name: 'Banana Bread', price: 3.50, category: 'Food' },
    { name: 'Avocado Toast', price: 8.00, category: 'Food' },
    { name: 'Breakfast Sandwich', price: 7.50, category: 'Food' },
    { name: 'Caesar Salad', price: 8.50, category: 'Food' },
    { name: 'Soup of the Day', price: 6.00, category: 'Food' },
    { name: 'New York Cheesecake', price: 5.50, category: 'Food' },
    { name: 'Almond Croissant', price: 4.25, category: 'Food' },
    { name: 'Granola Bowl', price: 7.00, category: 'Food' },
  ];

  const orderItemsContainer = document.getElementById('orderItems');
  const cartItemsContainer = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartTotal = document.getElementById('cartTotal');
  const cartCount = document.getElementById('cartCount');
  const cartSidebar = document.getElementById('orderCart');
  const cartMobileBtn = document.getElementById('cartMobileBtn');
  const cartOverlay = document.getElementById('cartOverlay');
  const orderForm = document.getElementById('orderForm');
  const orderSuccess = document.getElementById('orderSuccess');

  let cart = {};

  if (orderItemsContainer) {
    const categories = [...new Set(menuItems.map(i => i.category))];
    let html = '';
    categories.forEach(cat => {
      const items = menuItems.filter(i => i.category === cat);
      const iconMap = { Coffee: 'fa-mug-hot', Tea: 'fa-leaf', Food: 'fa-utensils' };
      html += `<div class="menu-section" data-animate="fade-up">
        <h3><i class="fas ${iconMap[cat] || 'fa-mug-hot'}" style="color:var(--accent);"></i> ${cat}</h3>
        <div class="menu-grid">
          ${items.map(item => `
            <div class="menu-item" data-name="${item.name}" data-price="${item.price}">
              <div class="item-info">
                <div class="name">${item.name}</div>
                <div class="desc">$${item.price.toFixed(2)}</div>
              </div>
              <button class="item-action add-to-cart" title="Add ${item.name} to cart" aria-label="Add ${item.name} to cart">
                <i class="fas fa-plus-circle"></i>
              </button>
            </div>
          `).join('')}
        </div>
      </div>`;
    });
    orderItemsContainer.innerHTML = html;

    document.querySelectorAll('#orderItems [data-animate]').forEach(el => {
      if (orderObserver) orderObserver.observe(el);
    });

    orderItemsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-to-cart');
      if (!btn) return;
      const item = btn.closest('.menu-item');
      const name = item.dataset.name;
      const price = parseFloat(item.dataset.price);
      addToCart(name, price);
      btn.innerHTML = '<i class="fas fa-check" style="color:#4CAF50;"></i>';
      setTimeout(() => { btn.innerHTML = '<i class="fas fa-plus-circle"></i>'; }, 600);
    });
  }

  const orderObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        orderObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  function addToCart(name, price) {
    if (cart[name]) {
      cart[name].qty += 1;
    } else {
      cart[name] = { price, qty: 1 };
    }
    renderCart();
  }

  function removeFromCart(name) {
    if (cart[name]) {
      cart[name].qty -= 1;
      if (cart[name].qty <= 0) {
        delete cart[name];
      }
    }
    renderCart();
  }

  function renderCart() {
    if (!cartItemsContainer) return;
    const items = Object.entries(cart);
    if (items.length === 0) {
      cartItemsContainer.innerHTML = '';
      cartEmpty.style.display = 'block';
      cartTotal.textContent = '$0.00';
      if (cartCount) cartCount.textContent = '0';
      if (cartSidebar) cartSidebar.classList.remove('has-items');
      if (cartMobileBtn) {
        const badge = cartMobileBtn.querySelector('.cart-badge');
        if (badge) badge.textContent = '0';
      }
      return;
    }
    cartEmpty.style.display = 'none';
    if (cartSidebar) cartSidebar.classList.add('has-items');
    let total = 0;
    let count = 0;
    let html = '';
    items.forEach(([name, data]) => {
      total += data.price * data.qty;
      count += data.qty;
      html += `
        <div class="cart-item">
          <div>
            <div class="cart-item-name">${name}</div>
            <div class="cart-item-qty">
              <button onclick="window._removeFromCart('${name}')" aria-label="Remove one ${name}"><i class="fas fa-minus"></i></button>
              <span>${data.qty}</span>
              <button onclick="window._addToCart('${name}', ${data.price})" aria-label="Add one more ${name}"><i class="fas fa-plus"></i></button>
            </div>
          </div>
          <span class="cart-item-price">$${(data.price * data.qty).toFixed(2)}</span>
        </div>
      `;
    });
    cartItemsContainer.innerHTML = html;
    cartTotal.textContent = `$${total.toFixed(2)}`;
    if (cartCount) cartCount.textContent = count;
    if (cartMobileBtn) {
      const badge = cartMobileBtn.querySelector('.cart-badge');
      if (badge) badge.textContent = count;
    }
  }

  window._addToCart = addToCart;
  window._removeFromCart = removeFromCart;

  // Mobile cart toggle
  if (cartMobileBtn && cartSidebar && cartOverlay) {
    cartMobileBtn.addEventListener('click', () => {
      cartSidebar.classList.add('mobile-open');
      cartOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    function closeMobileCart() {
      cartSidebar.classList.remove('mobile-open');
      cartOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    cartOverlay.addEventListener('click', closeMobileCart);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && cartSidebar.classList.contains('mobile-open')) closeMobileCart();
    });
  }

  if (orderForm) {
    setupValidation(orderForm);

    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(orderForm)) return;

      const items = Object.entries(cart);
      if (items.length === 0) {
        alert('Your cart is empty! Add some items before placing an order.');
        return;
      }

      const orderData = new FormData(orderForm);
      orderData.append('_subject', 'New Order - Shamail\'s Cafe');
      orderData.append('order_items', JSON.stringify(cart));
      orderData.append('order_total', cartTotal.textContent);

      const submitBtn = orderForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Placing order...';
      submitBtn.disabled = true;

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          body: orderData,
          headers: { 'Accept': 'application/json' },
        });
        if (res.ok) {
          orderForm.style.display = 'none';
          orderSuccess.classList.add('show');
          cart = {};
          renderCart();
        } else {
          throw new Error('Failed');
        }
      } catch {
        alert('Something went wrong. Please call us at (555) 123-4567.');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  // ---------- Reservation Form ----------
  const reservationForm = document.getElementById('reservationForm');
  const reservationSuccess = document.getElementById('reservationSuccess');

  if (reservationForm) {
    setupValidation(reservationForm);

    const dateInput = reservationForm.querySelector('input[type="date"]');
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    reservationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validateForm(reservationForm)) return;

      const data = new FormData(reservationForm);
      data.append('_subject', 'New Reservation - Shamail\'s Cafe');

      const submitBtn = reservationForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
      submitBtn.disabled = true;

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' },
        });
        if (res.ok) {
          reservationForm.style.display = 'none';
          reservationSuccess.classList.add('show');
        } else {
          throw new Error('Failed');
        }
      } catch {
        alert('Something went wrong. Please call us at (555) 123-4567.');
      } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }
})();
