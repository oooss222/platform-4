document.addEventListener('DOMContentLoaded', () => {
  // Карусель изображений
  const carouselImages = document.querySelector('.carousel-images');
  const carouselLeftBtn = document.querySelector('.carousel-left');
  const carouselRightBtn = document.querySelector('.carousel-right');

  if (carouselImages && carouselLeftBtn && carouselRightBtn) {
    const images = [
      document.querySelector('.carousel-images img')?.src || 'images/placeholder.jpg'
    ];

    const listingId = new URLSearchParams(window.location.search).get('id');
    const listing = listingsData.find(item => item.id === parseInt(listingId));
    if (listing && listing.images) {
      images.length = 0;
      images.push(...listing.images);
    }

    carouselImages.innerHTML = images.map((src, index) => `
      <img src="${src}" alt="Изображение объявления ${index + 1}" class="${index === 0 ? 'active' : ''}">
    `).join('');

    let currentImage = 0;
    const updateCarousel = () => {
      const imgs = carouselImages.querySelectorAll('img');
      imgs.forEach((img, index) => {
        img.classList.toggle('active', index === currentImage);
      });
      carouselLeftBtn.style.display = currentImage === 0 ? 'none' : 'flex';
      carouselRightBtn.style.display = currentImage === images.length - 1 ? 'none' : 'flex';
    };

    carouselLeftBtn.addEventListener('click', () => {
      if (currentImage > 0) {
        currentImage--;
        updateCarousel();
      }
    });

    carouselRightBtn.addEventListener('click', () => {
      if (currentImage < images.length - 1) {
        currentImage++;
        updateCarousel();
      }
    });

    carouselImages.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && currentImage > 0) {
        currentImage--;
        updateCarousel();
      } else if (e.key === 'ArrowRight' && currentImage < images.length - 1) {
        currentImage++;
        updateCarousel();
      }
    });
  }

  // Кнопка "Добавить в избранное"
  const favoriteBtn = document.getElementById('favorite-btn');
  const favoriteText = document.getElementById('favorite-text');
  if (favoriteBtn && favoriteText) {
    const listingId = parseInt(new URLSearchParams(window.location.search).get('id'));
    const listing = listingsData.find(item => item.id === listingId);
    if (listing) {
      const favorites = JSON.parse(localStorage.getItem('compareList') || '[]');
      const isFavorite = favorites.some(item => item.id === listingId);
      favoriteBtn.classList.toggle('active', isFavorite);
      favoriteText.textContent = isFavorite ? 'Удалить из избранного' : 'Добавить в избранное';

      favoriteBtn.addEventListener('click', () => {
        let favorites = JSON.parse(localStorage.getItem('compareList') || '[]');
        if (favorites.some(item => item.id === listingId)) {
          favorites = favorites.filter(item => item.id !== listingId);
          favoriteBtn.classList.remove('active');
          favoriteText.textContent = 'Добавить в избранное';
        } else {
          favorites.push(listing);
          favoriteBtn.classList.add('active');
          favoriteText.textContent = 'Удалить из избранного';
        }
        localStorage.setItem('compareList', JSON.stringify(favorites));
      });
    }
  }

  // Горизонтальный скроллинг и полупрозрачность для похожих объявлений
  const relatedGrid = document.getElementById('other-listings-grid');
  const relatedScrollLeftBtn = document.getElementById('related-scroll-left');
  const relatedScrollRightBtn = document.getElementById('related-scroll-right');

  if (relatedGrid && relatedScrollLeftBtn && relatedScrollRightBtn) {
    function updateScrollButtons() {
      const isAtStart = relatedGrid.scrollLeft <= 0;
      const isAtEnd = relatedGrid.scrollLeft + relatedGrid.clientWidth >= relatedGrid.scrollWidth - 1;
      relatedScrollLeftBtn.style.display = isAtStart ? 'none' : 'flex';
      relatedScrollRightBtn.style.display = isAtEnd ? 'none' : 'flex';
    }

    function updateCardVisibility() {
      const cards = relatedGrid.querySelectorAll('.listing-card');
      const gridRect = relatedGrid.getBoundingClientRect();
      cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const isFullyVisible = cardRect.left >= gridRect.left && cardRect.right <= gridRect.right;
        card.classList.toggle('partially-visible', !isFullyVisible);
      });
    }

    updateScrollButtons();
    updateCardVisibility();
    relatedGrid.addEventListener('scroll', () => {
      updateScrollButtons();
      updateCardVisibility();
    });
    window.addEventListener('resize', updateCardVisibility);

    relatedScrollLeftBtn.addEventListener('click', () => {
      relatedGrid.scrollBy({ left: -160, behavior: 'smooth' });
    });

    relatedScrollRightBtn.addEventListener('click', () => {
      relatedGrid.scrollBy({ left: 160, behavior: 'smooth' });
    });
  }

  // Объявления подкатегории (без скроллинга)
  const subcategoryGrid = document.getElementById('subcategory-listings-grid');
  if (subcategoryGrid) {
    const listingId = parseInt(new URLSearchParams(window.location.search).get('id'));
    const listing = listingsData.find(item => item.id === listingId);
    if (listing) {
      const subcategoryListings = listingsData
        .filter(item => item.subcategory === listing.subcategory && item.id !== listingId)
        .slice(0, 10); // Ограничим до 10 объявлений
      subcategoryGrid.innerHTML = subcategoryListings.length > 0 ? subcategoryListings.map(item => `
        <a href="listing.html?id=${item.id}" class="listing-card">
          <div class="listing-image">
            <img src="${item.image || 'images/placeholder.jpg'}" alt="${item.title}">
          </div>
          <div class="listing-body">
            <h5>${item.title}</h5>
            <p class="price">${item.price}</p>
            <p class="location">${item.location}</p>
            ${item.isNew ? '<span class="badge">Новое</span>' : ''}
          </div>
        </a>
      `).join('') : '<p class="text-muted">Нет других объявлений в этой подкатегории.</p>';
    }
  }
});