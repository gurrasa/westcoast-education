import { loginUser } from '../utils/api.js';
import { showToast } from '../utils/toast.js';

export function initAdminAuth() {
  const form = document.getElementById('admin-login-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('admin-user').value;
    const password = document.getElementById('admin-pass').value;

    const user = await loginUser(email, password);

    if (user && user.email === 'admin') {
      const safeUser = { id: user.id, name: user.name, email: user.email };
      localStorage.setItem('user', JSON.stringify(safeUser));
      showToast('Loggar in som admin...', 'success');
      setTimeout(() => {
        window.location.href = 'admin.html';
      }, 1500);
    } else {
      showToast('Felaktiga administratörsuppgifter.', 'error');
    }
  });
}