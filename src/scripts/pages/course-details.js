import { getCourseById } from '../utils/api.js';

export async function initCourseDetails() {
  const container = document.getElementById('course-details-container');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('id');

  if (!courseId) {
    container.innerHTML = '<h2>Ingen kurs vald.</h2>';
    return;
  }

  const course = await getCourseById(courseId);
  if (!course) {
    container.innerHTML = '<h2>Kursen hittades inte.</h2>';
    return;
  }

  document.getElementById('course-image').src = course.image;
  document.getElementById('course-number').textContent = course.id;
  document.getElementById('course-title').textContent = course.title;
  document.getElementById('course-days').innerHTML = `<strong>Längd:</strong> ${course.days} dagar`;
  document.getElementById('course-availability').innerHTML = `<strong>Tillgänglighet:</strong> ${course.type}`;
  document.getElementById('course-description').textContent = course.description;

  const datesList = document.getElementById('course-dates');
  datesList.innerHTML = course.dates.map(date => `<li>${date}</li>`).join('');

  const bookingInput = document.querySelector('input[name="courseId"]');
  if (bookingInput) bookingInput.value = course.id;

  const bookingForm = container.querySelector('form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault(); 
      
      const loggedInUser = localStorage.getItem('user');
      const selectedType = document.getElementById('booking-type').value;

      if (!loggedInUser) {
        window.location.href = `auth.html?courseId=${course.id}&type=${selectedType}`;
      } else {
        window.location.href = `booking.html?courseId=${course.id}&type=${selectedType}`;
      }
    });
  }
}