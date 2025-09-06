// Сохранение просмотренного объявления в localStorage
function saveViewedListing(listing) {
  if (!listing) return;
  let viewed = JSON.parse(localStorage.getItem('viewedListings') || '[]');
  viewed = viewed.filter(item => item.id !== listing.id);
  viewed.unshift(listing);
  if (viewed.length > 5) viewed.pop();
  localStorage.setItem('viewedListings', JSON.stringify(viewed));
}

// Отображение недавно просмотренных объявлений
function displayRecentlyViewed() {
  const grid = document.getElementById('recently-viewed-grid');
  if (grid) {
    const viewed = JSON.parse(localStorage.getItem('viewedListings') || '[]');
    grid.innerHTML = viewed.length > 0 ? viewed.map(item => `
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
    `).join('') : '<p class="text-muted">Нет недавно просмотренных объявлений.</p>';
  }
}

// Заполнение сетки категорий
function populateCategoriesGrid() {
  const grid = document.getElementById('categories-grid');
  if (grid) {
    grid.innerHTML = categories.map(cat => `
      <a href="${cat.slug}.html" class="category-card">
        <i class="${cat.icon} category-icon"></i>
        <img src="${cat.image || 'images/placeholder.jpg'}" alt="${cat.name}">
        <span>${cat.name}</span>
      </a>
    `).join('');
  }
}

// Заполнение сетки подкатегорий
function populateSubcategoriesGrid(categorySlug) {
  const grid = document.getElementById('subcategories-grid');
  const category = categories.find(cat => cat.slug === categorySlug);
  if (grid && category) {
    grid.innerHTML = category.subcategories.map(sub => `
      <div class="subcategory-card" data-subcategory="${sub.name}">
        <i class="${sub.icon} subcategory-icon"></i>
        <img src="${sub.image || 'images/placeholder.jpg'}" alt="${sub.name}">
        <span>${sub.name}</span>
      </div>
    `).join('');
    document.querySelectorAll('.subcategory-card').forEach(card => {
      card.addEventListener('click', () => {
        const subcategory = card.dataset.subcategory;
        populateListingsGrid(categorySlug, subcategory);
      });
    });
  }
}

// Заполнение сетки объявлений
function populateListingsGrid(categorySlug = null, subcategory = null) {
  const grid = document.getElementById('listings-grid');
  if (grid) {
    let filteredListings = categorySlug 
      ? listingsData.filter(item => item.categorySlug === categorySlug)
      : listingsData;
    if (subcategory) {
      filteredListings = filteredListings.filter(item => item.subcategory === subcategory);
    }
    grid.innerHTML = filteredListings.length > 0 ? filteredListings.map(item => `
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
    `).join('') : '<p class="text-muted">Нет объявлений в этой категории.</p>';
  }
}

// Заполнение других объявлений
function populateOtherListings(categorySlug, currentListingId) {
  const grid = document.getElementById('other-listings-grid');
  if (grid) {
    const filteredListings = listingsData.filter(item => 
      item.categorySlug === categorySlug && item.id !== currentListingId
    ).slice(0, 4);
    grid.innerHTML = filteredListings.length > 0 ? filteredListings.map(item => `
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
    `).join('') : '<p class="text-muted">Нет других объявлений в этой категории.</p>';
  }
}

// Заполнение страницы объявления
function populateListingDetails() {
  const params = new URLSearchParams(window.location.search);
  const listingId = parseInt(params.get('id'));
  const listing = listingsData.find(item => item.id === listingId);

  if (listing && document.getElementById('main-image')) {
    document.getElementById('main-image').innerHTML = `
      <img src="${listing.image || 'images/placeholder.jpg'}" alt="${listing.title}" style="width: 100%; height: 100%; object-fit: cover;">
    `;
    document.getElementById('listing-price').textContent = listing.price || 'Не указана';
    document.getElementById('listing-phone').textContent = listing.phone || 'Не указан';
    document.getElementById('listing-status').textContent = listing.isNew ? 'Новое' : 'Б/У';
    const whatsappLink = document.getElementById('whatsapp-link');
    whatsappLink.href = `https://wa.me/${listing.whatsapp || '992123456789'}`;
    const callLink = document.getElementById('call-link');
    callLink.href = `tel:${listing.phone || '+992123456789'}`;
    document.getElementById('listing-desc-text').textContent = listing.description || 'Описание отсутствует';
    saveViewedListing(listing);
    displayRecentlyViewed();
    populateOtherListings(listing.categorySlug, listing.id);
    const compareBtn = document.getElementById('compare-btn');
    if (compareBtn) {
      compareBtn.addEventListener('click', () => {
        let compareList = JSON.parse(localStorage.getItem('compareList') || '[]');
        if (!compareList.some(item => item.id === listing.id)) {
          compareList.push(listing);
          localStorage.setItem('compareList', JSON.stringify(compareList));
          alert('Объявление добавлено в сравнение!');
        } else {
          alert('Объявление уже в списке сравнения!');
        }
      });
    }
  } else if (document.getElementById('listing-description')) {
    document.getElementById('listing-description').innerHTML = `
      <h2>Объявление не найдено</h2>
      <p class="text-muted">Пожалуйста, проверьте правильность ID объявления.</p>
    `;
  }
}

// Обработка поиска
function handleSearch() {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  if (searchInput && searchBtn) {
    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.toLowerCase().trim();
      const grid = document.getElementById('listings-grid');
      if (grid) {
        const filteredListings = listingsData.filter(item => 
          item.title.toLowerCase().includes(query) || 
          item.categorySlug.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        );
        grid.innerHTML = filteredListings.length > 0 ? filteredListings.map(item => `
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
        `).join('') : '<p class="text-muted">Ничего не найдено.</p>';
      }
    });
  }
}

// Показ/скрытие кнопки прокрутки наверх
function handleScrollToTop() {
  const scrollBtn = document.getElementById('scroll-to-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// Управление горизонтальным скроллингом категорий и прозрачностью
function handleCategoryScroll() {
  const grid = document.getElementById('categories-grid');
  const scrollLeftBtn = document.getElementById('scroll-left');
  const scrollRightBtn = document.getElementById('scroll-right');

  if (grid && scrollLeftBtn && scrollRightBtn) {
    // Функция для проверки видимости карточек
    function updateCardVisibility() {
      const cards = grid.querySelectorAll('.category-card');
      const gridRect = grid.getBoundingClientRect();

      cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const isFullyVisible =
          cardRect.left >= gridRect.left &&
          cardRect.right <= gridRect.right;
        if (isFullyVisible) {
          card.classList.remove('partially-visible');
        } else {
          card.classList.add('partially-visible');
        }
      });
    }

    // Проверяем, нужен ли скроллинг
    function updateScrollButtons() {
      const isAtStart = grid.scrollLeft <= 0;
      const isAtEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;
      scrollLeftBtn.style.display = isAtStart ? 'none' : 'flex';
      scrollRightBtn.style.display = isAtEnd ? 'none' : 'flex';
    }

    // Инициализация состояния кнопок и видимости карточек
    updateScrollButtons();
    updateCardVisibility();

    // Обновление при скроллинге
    grid.addEventListener('scroll', () => {
      updateScrollButtons();
      updateCardVisibility();
    });

    // Обновление при изменении размера окна
    window.addEventListener('resize', updateCardVisibility);

    // Обработчики кликов
    scrollLeftBtn.addEventListener('click', () => {
      grid.scrollBy({ left: -200, behavior: 'smooth' });
    });

    scrollRightBtn.addEventListener('click', () => {
      grid.scrollBy({ left: 200, behavior: 'smooth' });
    });
  }
}

// Инициализация страницы
document.addEventListener('DOMContentLoaded', () => {
  populateCategoriesGrid();
  const categorySlug = window.location.pathname.split('/').pop().replace('.html', '');
  populateSubcategoriesGrid(categorySlug);
  populateListingsGrid(categorySlug);
  populateListingDetails();
  handleScrollToTop();
  handleSearch();
  handleCategoryScroll();
});