(() => {
  const menuItems = [
    { name: 'Espresso', desc: 'Rich & bold single shot', price: 3.50, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Double Espresso', desc: 'Double the intensity', price: 4.50, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Americano', desc: 'Espresso with hot water', price: 3.75, category: 'coffee', section: 'Coffee', tags: ['gf'] },
    { name: 'Latte', desc: 'Espresso with steamed milk', price: 4.50, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Cappuccino', desc: 'Espresso with foamed milk', price: 4.00, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Flat White', desc: 'Velvety smooth microfoam', price: 4.50, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Mocha', desc: 'Espresso with chocolate', price: 5.00, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Cold Brew', desc: 'Slow-steeped & smooth', price: 4.25, category: 'coffee', section: 'Coffee', tags: ['gf'] },
    { name: 'Iced Latte', desc: 'Chilled espresso with milk', price: 4.75, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Affogato', desc: 'Espresso over vanilla gelato', price: 5.50, category: 'coffee', section: 'Coffee', tags: [] },
    { name: 'Chai Latte', desc: 'Spiced tea with steamed milk', price: 4.50, category: 'tea', section: 'Teas & Specials', tags: [] },
    { name: 'Matcha Latte', desc: 'Ceremonial matcha & milk', price: 5.00, category: 'tea', section: 'Teas & Specials', tags: ['gf'] },
    { name: 'Hot Chocolate', desc: 'Rich Belgian cocoa', price: 4.00, category: 'tea', section: 'Teas & Specials', tags: [] },
    { name: 'Iced Matcha', desc: 'Chilled matcha perfection', price: 5.25, category: 'tea', section: 'Teas & Specials', tags: ['gf'] },
    { name: 'London Fog', desc: 'Earl Grey with vanilla', price: 4.75, category: 'tea', section: 'Teas & Specials', tags: [] },
    { name: 'Matcha Lemonade', desc: 'Vibrant & refreshing', price: 5.25, category: 'tea', section: 'Teas & Specials', tags: ['gf', 'veg'] },
    { name: 'Berry Hibiscus Tea', desc: 'Floral & fruity iced tea', price: 4.25, category: 'tea', section: 'Teas & Specials', tags: ['gf', 'veg'] },
    { name: 'Seasonal Special', desc: 'Ask your barista!', price: 5.50, category: 'tea', section: 'Teas & Specials', tags: [] },
    { name: 'Butter Croissant', desc: 'Flaky & golden', price: 3.75, category: 'food', section: 'Food', tags: ['veg'] },
    { name: 'Blueberry Muffin', desc: 'Bursting with berries', price: 3.50, category: 'food', section: 'Food', tags: ['veg'] },
    { name: 'Banana Bread', desc: 'Moist & comforting', price: 3.50, category: 'food', section: 'Food', tags: ['veg'] },
    { name: 'Avocado Toast', desc: 'Sourdough, avocado, chili', price: 8.00, category: 'food', section: 'Food', tags: ['veg'] },
    { name: 'Breakfast Sandwich', desc: 'Egg, cheese, bacon on brioche', price: 7.50, category: 'food', section: 'Food', tags: [] },
    { name: 'Caesar Salad', desc: 'Crisp romaine, parmesan', price: 8.50, category: 'food', section: 'Food', tags: ['gf'] },
    { name: 'Soup of the Day', desc: 'Ask your server', price: 6.00, category: 'food', section: 'Food', tags: ['veg', 'gf'] },
    { name: 'New York Cheesecake', desc: 'Creamy & indulgent', price: 5.50, category: 'food', section: 'Food', tags: ['veg'] },
    { name: 'Almond Croissant', desc: 'Filled with almond cream', price: 4.25, category: 'food', section: 'Food', tags: ['veg'] },
    { name: 'Granola Bowl', desc: 'Yogurt, honey, fresh fruit', price: 7.00, category: 'food', section: 'Food', tags: ['veg'] },
  ];

  const container = document.getElementById('menuContainer');
  const searchInput = document.getElementById('menuSearch');
  const tabContainer = document.getElementById('menuTabs');

  if (!container) return;

  const categories = [...new Set(menuItems.map(i => i.category))];
  const sections = [...new Set(menuItems.map(i => i.section))];

  let activeCategory = 'all';
  let searchQuery = '';

  const tagLabels = { veg: 'Veg', gf: 'GF' };

  function buildTabs() {
    tabContainer.innerHTML = `
      <button class="menu-tab active" data-cat="all">All</button>
      ${categories.map(cat =>
        `<button class="menu-tab" data-cat="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</button>`
      ).join('')}
    `;
    tabContainer.addEventListener('click', (e) => {
      const tab = e.target.closest('.menu-tab');
      if (!tab) return;
      tabContainer.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.cat;
      renderMenu();
    });
  }

  function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark style="background:rgba(212,165,116,0.3);color:#2C1810;padding:0 2px;border-radius:2px;">$1</mark>');
  }

  function renderMenu() {
    const filtered = menuItems.filter(item => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch = !searchQuery ||
        item.name.toLowerCase().includes(searchQuery) ||
        item.desc.toLowerCase().includes(searchQuery);
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:4rem 0;color:var(--text-light);">
          <i class="fas fa-search" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:0.3;"></i>
          <p style="font-size:1.1rem;">No items found</p>
          <p style="font-size:0.9rem;margin-top:0.5rem;">Try a different search or category.</p>
        </div>
      `;
      return;
    }

    let html = '';
    sections.forEach(section => {
      const sectionItems = filtered.filter(i => i.section === section);
      if (sectionItems.length === 0) return;

      const iconMap = { 'Coffee': 'fa-mug-hot', 'Teas & Specials': 'fa-leaf', 'Food': 'fa-utensils' };
      const icon = iconMap[section] || 'fa-mug-hot';

      html += `<div class="menu-section" data-animate="fade-up">
        <h3><i class="fas ${icon}" style="color:var(--accent);"></i> ${section}</h3>
        <div class="menu-grid">
          ${sectionItems.map(item => `
            <div class="menu-item">
              <div class="item-info">
                <div class="name">${highlightText(item.name, searchQuery)}</div>
                <div class="desc">${highlightText(item.desc, searchQuery)}</div>
                ${item.tags.length ? `<div class="menu-item-dietary">${item.tags.map(t => `<span class="diet-badge ${t}">${tagLabels[t]}</span>`).join('')}</div>` : ''}
              </div>
              <span class="item-price">$${item.price.toFixed(2)}</span>
            </div>
          `).join('')}
        </div>
      </div>`;
    });

    container.innerHTML = html;

    document.querySelectorAll('[data-animate]').forEach(el => {
      if (menuObserver) menuObserver.observe(el);
    });
  }

  const menuObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        menuObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderMenu();
    });
  }

  buildTabs();
  renderMenu();
})();
