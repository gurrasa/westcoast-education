import { isValidCourseId, isValidCourseDays } from '../utils/courseValidator.js';
// @ts-ignore
import { showToast } from '../utils/toast.js';


// Definition av en kurs
interface NewCourse {
    id: string;        
    title: string;     
    days: number;      
    cost: number;
    type: string;      
    category: string;  
    image: string;
    dates: string[]; 
    description: string;
  }
  
  interface Booking {
    id: string;
    courseId: string;
    name: string;
    email: string;
    date: string;
  }
  
  const API_BASE_URL = 'http://localhost:3000';
  
  async function fetchAndRenderBookings(): Promise<void> {
    const tableBody = document.getElementById('admin-bookings-table') as HTMLTableSectionElement;
    if (!tableBody) return;
  
    try {
      const response = await fetch(`${API_BASE_URL}/bookings`);
      const bookings: Booking[] = await response.json(); 
      
      tableBody.innerHTML = '';
      
      if(bookings.length === 0) {
          tableBody.innerHTML = `<tr><td colspan="4" style="padding: 10px;">Inga bokningar hittades.</td></tr>`;
          return;
      }
  
      bookings.forEach(booking => {
        const tr = document.createElement('tr');
        const dateObj = new Date(booking.date);
        const formattedDate = dateObj.toLocaleDateString('sv-SE', { year: 'numeric', month: 'short', day: 'numeric' });
        
        tr.innerHTML = `
          <td style="padding: 10px; border-bottom: 1px solid var(--color-border);"><span class="course-badge">${booking.courseId}</span></td>
          <td style="padding: 10px; border-bottom: 1px solid var(--color-border);">${booking.name}</td>
          <td style="padding: 10px; border-bottom: 1px solid var(--color-border);"><a href="mailto:${booking.email}" style="color: var(--color-primary);">${booking.email}</a></td>
          <td style="padding: 10px; border-bottom: 1px solid var(--color-border);">${formattedDate}</td>
        `;
        tableBody.appendChild(tr);
      });
  
    } catch (error) {
      console.error('Kunde inte läsa bokningar:', error);
    }
  }
  

function setupCourseForm(): void {
  const form = document.getElementById('admin-course-form') as HTMLFormElement;
  if (!form) return;

  form.addEventListener('submit', async (e: Event) => {
    e.preventDefault();

    const idInput = document.getElementById('course-number') as HTMLInputElement;
    const titleInput = document.getElementById('course-title') as HTMLInputElement;
    const daysInput = document.getElementById('course-days') as HTMLInputElement;
    const costInput = document.getElementById('course-cost') as HTMLInputElement;
    const categorySelect = document.getElementById('course-category') as HTMLSelectElement;
    const typeSelect = document.getElementById('course-type') as HTMLSelectElement;
    const dateInput = document.getElementById('course-date') as HTMLInputElement;
    const imgInput = document.getElementById('course-image') as HTMLInputElement;
    const descArea = document.getElementById('course-desc') as HTMLTextAreaElement;

    if (!isValidCourseId(idInput.value)) {
      showToast("Kursnumret måste börja med 'WCE-'", "error");
      return;
    }
    if (!isValidCourseDays(parseInt(daysInput.value))) {
      showToast("Kursen måste vara minst 1 dag lång.", "error");
      return;
    }

    
    let finalImageUrl = imgInput.value.trim();
    if (finalImageUrl === "") {
        finalImageUrl = "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=800&auto=format&fit=crop";
    }

    const newCourse: NewCourse = {
      id: idInput.value,
      title: titleInput.value,
      days: parseInt(daysInput.value),
      cost: parseInt(costInput.value),
      category: categorySelect.value,
      type: typeSelect.value,
      dates: [dateInput.value], 
      image: finalImageUrl, 
      description: descArea.value
    };

    try {
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCourse)
      });

      if (response.ok) {
        showToast(`Kursen ${newCourse.title} är nu publicerad!`, "success");
        form.reset();
      } else {
        showToast('Ett fel uppstod när kursen skulle sparas.', 'error');
      }
    } catch (error) {
      console.error('Kunde inte spara kurs:', error);
    }
  });
}


export function initAdmin(): void {

  const userString = localStorage.getItem('user');
  const loggedInUser = userString ? JSON.parse(userString) : null;
  
  if (!loggedInUser || loggedInUser.email !== 'admin') {
    document.body.innerHTML = `
      <div style="text-align: center; margin-top: 20vh; font-family: sans-serif;">
        <h1 style="color: #D32F2F;">Åtkomst nekad</h1>
        <p>Du måste logga in som administratör för att se denna sida.</p>
        <a href="index.html" style="color: #0056D2; text-decoration: underline;">Tillbaka till startsidan</a>
      </div>
    `;
    return; 
  }
 
  
  
  fetchAndRenderBookings();
  setupCourseForm();
}