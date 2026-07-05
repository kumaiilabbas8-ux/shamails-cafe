(() => {
  const galleryItems = [
    { label: 'Cozy Corner', colors: 'linear-gradient(135deg, #3E2723, #5D4037)', icon: 'fa-couch' },
    { label: 'Fresh Brew', colors: 'linear-gradient(135deg, #D4A574, #3E2723)', icon: 'fa-mug-hot' },
    { label: 'Artisan Pastries', colors: 'linear-gradient(135deg, #5D4037, #795548)', icon: 'fa-bread-slice' },
    { label: 'Barista at Work', colors: 'linear-gradient(135deg, #c4945e, #D4A574)', icon: 'fa-user-chef' },
    { label: 'Sunlight & Coffee', colors: 'linear-gradient(135deg, #795548, #D4A574)', icon: 'fa-sun' },
    { label: 'Community Vibes', colors: 'linear-gradient(135deg, #3E2723, #795548)', icon: 'fa-users' },
    { label: 'Morning Ritual', colors: 'linear-gradient(135deg, #2C1810, #5D4037)', icon: 'fa-cloud-sun' },
    { label: 'Latte Art', colors: 'linear-gradient(135deg, #D4A574, #c4945e)', icon: 'fa-palette' },
  ];

  const grid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (!grid) return;

  let currentIndex = 0;

  function renderGallery() {
    grid.innerHTML = galleryItems.map((item, i) => `
      <div class="gallery-item" data-animate="fade-up" data-animate-delay="${(i % 4) + 1}"
           style="background: ${item.colors};"
           data-index="${i}"
           role="button"
           tabindex="0"
           aria-label="View ${item.label}">
        <i class="fas ${item.icon}" style="font-size:3rem;color:rgba(255,255,255,0.35);" aria-hidden="true"></i>
        <span class="label">${item.label}</span>
        <div class="gallery-overlay">
          <span><i class="fas fa-expand"></i> View</span>
        </div>
      </div>
    `).join('');

    grid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;
      currentIndex = parseInt(item.dataset.index);
      openLightbox(currentIndex);
    });

    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const item = e.target.closest('.gallery-item');
        if (!item) return;
        e.preventDefault();
        currentIndex = parseInt(item.dataset.index);
        openLightbox(currentIndex);
      }
    });

    document.querySelectorAll('[data-animate]').forEach(el => {
      if (galleryObserver) galleryObserver.observe(el);
    });
  }

  const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        galleryObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  function openLightbox(index) {
    const item = galleryItems[index];
    lightboxImage.style.background = item.colors;
    lightboxImage.innerHTML = `<i class="fas ${item.icon}" style="font-size:5rem;color:rgba(255,255,255,0.25);" aria-hidden="true"></i>`;
    lightboxCaption.textContent = item.label;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
    updateNavButtons();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
  }

  function updateNavButtons() {
    if (lightboxPrev) lightboxPrev.style.display = galleryItems.length > 1 ? 'flex' : 'none';
    if (lightboxNext) lightboxNext.style.display = galleryItems.length > 1 ? 'flex' : 'none';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  renderGallery();
})();
