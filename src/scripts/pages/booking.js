import { createBooking } from '../utils/api.js';
import { showToast } from '../utils/toast.js'; 

export function initBooking() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const loggedInUser = JSON.parse(localStorage.getItem('user'));
  if (!loggedInUser) {
    const currentParams = window.location.search;
    window.location.href = `auth.html${currentParams}`;
    return;
  }

  document.getElementById('customer-name').value = loggedInUser.name;
  document.getElementById('customer-email').value = loggedInUser.email;
  document.getElementById('customer-phone').value = loggedInUser.phone;
  const addressField = document.getElementById('billing-address') || document.getElementById('customer-address');
  if(addressField) addressField.value = loggedInUser.address;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('courseId') || 'Okänd kurs';
    const type = urlParams.get('type') || 'Klassrum';

    const bookingData = {
      courseId,
      type,
      userId: loggedInUser.id,
      name: document.getElementById('customer-name').value,
      email: document.getElementById('customer-email').value,
      phone: document.getElementById('customer-phone').value,
      address: addressField ? addressField.value : '',
      status: 'Bekräftad',
      date: new Date().toISOString()
    };

    const result = await createBooking(bookingData);
    
    if (result) {
      // Lyckad bokning! Skicka dem DIREKT till bekräftelsesidan utan väntetid!
      window.location.href = 'confirmation.html';
    } else {
      // Behåll fel-notisen ifall nätverket skulle krascha
      showToast('Kunde inte spara bokningen. Vänligen försök igen.', 'error');
    }
  });
}