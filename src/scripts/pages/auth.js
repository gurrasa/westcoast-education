import { loginUser, registerUser } from '../utils/api.js';
import { showToast } from '../utils/toast.js';

export function initAuth() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  
  if (!loginForm && !registerForm) return;

  // --- Toggle-logik för att byta mellan korten ---
  const showRegisterBtn = document.getElementById('show-register');
  const showLoginBtn = document.getElementById('show-login');
  const loginCard = document.getElementById('login-card');
  const registerCard = document.getElementById('register-card');

  if(showRegisterBtn) {
    showRegisterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      loginCard.style.display = 'none';
      registerCard.style.display = 'block';
    });
  }

  if(showLoginBtn) {
    showLoginBtn.addEventListener('click', (e) => {
      e.preventDefault();
      registerCard.style.display = 'none';
      loginCard.style.display = 'block';
    });
  }

  // --- Hantera Inloggning ---
  if(loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const user = await loginUser(email, password);

      if (user) {
        handleSuccessfulAuth(user);
      } else {
        showToast('Fel e-post eller lösenord.', 'error');
      }      
    });
  }

  // --- Hantera Registrering ---
  if(registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newUserData = {
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        password: document.getElementById('reg-password').value,
        phone: "", 
        address: ""
      };

      const newUser = await registerUser(newUserData);
      
      if (newUser) {
        handleSuccessfulAuth(newUser);
      } else {
         showToast('Något gick fel vid registreringen.', 'error');
      }
    });
  }
}

// Hjälpfunktion för att logga in användaren i webbläsaren och skicka dem rätt
function handleSuccessfulAuth(user) {
  const safeUser = { id: user.id, name: user.name, email: user.email, phone: user.phone || '', address: user.address || '' };
  localStorage.setItem('user', JSON.stringify(safeUser));
  
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('courseId');
  const type = urlParams.get('type') || 'Klassrum';

  if (courseId) {
    window.location.href = `booking.html?courseId=${courseId}&type=${type}`;
  } else {
    window.location.href = 'index.html';
  }
}