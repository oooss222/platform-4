document.addEventListener('DOMContentLoaded', () => {
  // Переключение вкладок
  const tabs = document.querySelectorAll('.auth-tab');
  const forms = document.querySelectorAll('.auth-form');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      forms.forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`${tab.dataset.tab}-form`).classList.add('active');
    });
  });

  // Валидация формы входа
  const loginForm = document.getElementById('login-form-element');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value.trim();
      const emailError = document.getElementById('login-email-error');
      const passwordError = document.getElementById('login-password-error');

      emailError.textContent = '';
      passwordError.textContent = '';

      let isValid = true;

      if (!email) {
        emailError.textContent = 'Пожалуйста, введите email';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = 'Введите корректный email';
        isValid = false;
      }

      if (!password) {
        passwordError.textContent = 'Пожалуйста, введите пароль';
        isValid = false;
      } else if (password.length < 6) {
        passwordError.textContent = 'Пароль должен быть не менее 6 символов';
        isValid = false;
      }

      if (isValid) {
        alert('Вход выполнен (заглушка для backend)');
        // Здесь можно добавить отправку данных на сервер
      }
    });
  }

  // Валидация формы регистрации
  const registerForm = document.getElementById('register-form-element');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('register-name').value.trim();
      const email = document.getElementById('register-email').value.trim();
      const password = document.getElementById('register-password').value.trim();
      const nameError = document.getElementById('register-name-error');
      const emailError = document.getElementById('register-email-error');
      const passwordError = document.getElementById('register-password-error');

      nameError.textContent = '';
      emailError.textContent = '';
      passwordError.textContent = '';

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

      if (!password) {
        passwordError.textContent = 'Пожалуйста, введите пароль';
        isValid = false;
      } else if (password.length < 6) {
        passwordError.textContent = 'Пароль должен быть не менее 6 символов';
        isValid = false;
      }

      if (isValid) {
        alert('Регистрация выполнена (заглушка для backend)');
        // Здесь можно добавить отправку данных на сервер
      }
    });
  }
});