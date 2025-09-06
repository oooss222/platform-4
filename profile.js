document.addEventListener('DOMContentLoaded', () => {
  // Заглушка для данных пользователя
  const user = {
    name: localStorage.getItem('userName') || 'Имя пользователя',
    email: localStorage.getItem('userEmail') || 'email@example.com',
    avatar: localStorage.getItem('userAvatar') || 'images/placeholder.jpg'
  };

  // Обновление информации профиля
  const profileName = document.getElementById('profile-name');
  const profileEmail = document.getElementById('profile-email');
  const profileAvatar = document.querySelector('.profile-avatar');
  if (profileName && profileEmail && profileAvatar) {
    profileName.textContent = user.name;
    profileEmail.textContent = user.email;
    profileAvatar.src = user.avatar;
  }

  // Переключение вкладок
  const tabs = document.querySelectorAll('.profile-tab');
  const contents = document.querySelectorAll('.profile-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  // Отображение объявлений пользователя (заглушка)
  const myListingsGrid = document.getElementById('my-listings-grid');
  if (myListingsGrid) {
    // Предполагаем, что userId хранится в localStorage после входа
    const userId = localStorage.getItem('userId') || 'user1';
    const userListings = listingsData.filter(item => item.userId === userId);
    myListingsGrid.innerHTML = userListings.length > 0 ? userListings.map(item => `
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
    `).join('') : '<p class="text-muted">У вас нет объявлений.</p>';
  }

  // Отображение избранных объявлений
  const favoritesGrid = document.getElementById('favorites-grid');
  if (favoritesGrid) {
    const favorites = JSON.parse(localStorage.getItem('compareList') || '[]');
    favoritesGrid.innerHTML = favorites.length > 0 ? favorites.map(item => `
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
    `).join('') : '<p class="text-muted">Нет избранных объявлений.</p>';
  }

  // Валидация формы настроек
  const settingsForm = document.getElementById('profile-settings-form');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('profile-settings-name').value.trim();
      const email = document.getElementById('profile-settings-email').value.trim();
      const password = document.getElementById('profile-settings-password').value.trim();
      const avatar = document.getElementById('profile-settings-avatar').files[0];
      const nameError = document.getElementById('profile-settings-name-error');
      const emailError = document.getElementById('profile-settings-email-error');
      const passwordError = document.getElementById('profile-settings-password-error');
      const avatarError = document.getElementById('profile-settings-avatar-error');

      nameError.textContent = '';
      emailError.textContent = '';
      passwordError.textContent = '';
      avatarError.textContent = '';

      let isValid = true;

      if (!name) {
        nameError.textContent = 'Пожалуйста, введите имя';
        isValid = false;
      } else if (name.length < 2) {
        nameError.textContent = 'Имя должно быть не менее 2 символов';
        isValid = false;
      }

      if (!email) {
        emailError.textContent = 'Пожалуйста, введите email';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = 'Введите корректный email';
        isValid = false;
      }

      if (password && password.length < 6) {
        passwordError.textContent = 'Пароль должен быть не менее 6 символов';
        isValid = false;
      }

      if (avatar && !['image/jpeg', 'image/png'].includes(avatar.type)) {
        avatarError.textContent = 'Пожалуйста, загрузите изображение в формате JPEG или PNG';
        isValid = false;
      }

      if (isValid) {
        // Сохранение данных в localStorage (заглушка для backend)
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        if (avatar) {
          const reader = new FileReader();
          reader.onload = () => {
            localStorage.setItem('userAvatar', reader.result);
            profileAvatar.src = reader.result;
          };
          reader.readAsDataURL(avatar);
        }
        if (password) {
          localStorage.setItem('userPassword', password); // В реальном приложении пароль нужно хешировать
        }
        profileName.textContent = name;
        profileEmail.textContent = email;
        alert('Настройки сохранены (заглушка для backend)');
      }
    });
  }
});