import { initHome } from './pages/home.js';
import { initCourseDetails } from './pages/course-details.js';
import { initAuth } from './pages/auth.js';
import { initBooking } from './pages/booking.js';
import { initCourses } from './pages/courses.js';
import { initAdmin } from './pages/admin.js';
import { showToast } from './utils/toast.js';
import { initAdminAuth } from './pages/adminAuth.js';

function checkAuthStatus() {
  const loggedInUser = JSON.parse(localStorage.getItem('user'));
  
  const navLinks = document.querySelectorAll('.nav-list a');
  let loginLink = null;
  
  navLinks.forEach(link => {
    if (link.getAttribute('href') === 'auth.html' || link.textContent === 'Logga ut') {
      loginLink = link;
    }
  });

  if (!loginLink) return;

  if (loggedInUser) {
    loginLink.textContent = 'Logga ut';
    loginLink.href = '#';

    const newLoginLink = loginLink.cloneNode(true);
    loginLink.parentNode.replaceChild(newLoginLink, loginLink);

    newLoginLink.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('user'); 
      window.location.href = 'index.html'; 
    });
  } else {
    loginLink.textContent = 'Logga in';
    loginLink.href = 'auth.html';
  }
}

function setupAdminLogin() {
  const adminTrigger = document.getElementById('admin-login-trigger');
  
  if (adminTrigger) {
    adminTrigger.addEventListener('click', async (e) => {
      e.preventDefault(); 
      
      const adminName = prompt("Administratörsanvändarnamn:");
      if (!adminName) return; 
      
      const adminPass = prompt("Lösenord:");
      if (!adminPass) return;

      const { loginUser } = await import('./utils/api.js');
      const user = await loginUser(adminName, adminPass);

         if (user && user.email === 'admin') {
          const safeUser = { id: user.id, name: user.name, email: user.email, phone: user.phone || '' };
          localStorage.setItem('user', JSON.stringify(safeUser));
          
          showToast('Välkommen in i kontrollpanelen!', 'success'); 
          
          setTimeout(() => {
            window.location.href = 'admin.html';
          }, 4000); //
        } else {
          showToast('Felaktiga administratörsuppgifter.', 'error'); 
        }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  checkAuthStatus();
  initHome();
  initCourseDetails();
  initAuth();
  initBooking();
  initCourses();
  initAdmin();
  initAdminAuth(); 
});
