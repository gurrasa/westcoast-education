import { fetchCourses } from '../utils/api.js';

export async function initCourses() {
  const container = document.getElementById('all-courses-container');
  if (!container) return; 

  // Hämta kurser från API
  let courses = await fetchCourses();
  
  // Funktion för att rita ut kurserna
  const render = (filteredCourses) => {
    container.innerHTML = '';
    
    if (filteredCourses.length === 0) {
      container.innerHTML = '<p>Inga kurser matchade din sökning.</p>';
      return;
    }

    filteredCourses.forEach(course => {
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
  };

  render(courses);

  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');

  const handleFilter = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;

    const filtered = courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm) || course.description.toLowerCase().includes(searchTerm);
      const matchesCategory = category === 'all' || course.category === category;
      return matchesSearch && matchesCategory;
    });

    render(filtered);
  };

  searchInput.addEventListener('input', handleFilter);
  categoryFilter.addEventListener('change', handleFilter);
}