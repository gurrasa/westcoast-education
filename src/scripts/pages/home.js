import { fetchCourses } from '../utils/api.js';

export async function initHome() {
  const container = document.getElementById('popular-courses-container');
  if (!container) return;

  container.innerHTML = '<p>Laddar kurser...</p>';
  const courses = await fetchCourses();
  container.innerHTML = '';

  if (!courses || courses.length === 0) {
    container.innerHTML = '<p>Inga kurser hittades.</p>';
    return;
  }
 
  const popularCourses = courses.slice(0, 3);

  popularCourses.forEach(course => {
    const article = document.createElement('article');
    article.className = 'course-card';
    article.innerHTML = `
      <div class="course-card-image">
        <img src="${course.image}" alt="Bild för ${course.title}" loading="lazy">
      </div>
      <div class="course-card-content">
        <span class="course-badge">${course.category}</span>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-desc">${course.description}</p>
        <div class="course-footer">
          <span class="course-price">Längd: ${course.days} dagar</span>
          <a href="course-details.html?id=${course.id}" class="btn btn-outline">Läs mer</a>
        </div>
      </div>
    `;
    container.appendChild(article);
  });
}