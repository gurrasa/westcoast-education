const BASE_URL = 'http://localhost:3000';

export async function fetchCourses() {
  try {
    const response = await fetch(`${BASE_URL}/courses`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Kunde inte hämta kurser:', error);
    return [];
  }
}

export async function getCourseById(id) {
    try {
      const response = await fetch(`${BASE_URL}/courses/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Kunde inte hämta kurs med id ${id}:`, error);
      return null;
    }
  }

export async function createBooking(bookingData) {
  try {
    const response = await fetch(`${BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookingData)
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Kunde inte spara bokning:', error);
    return null;
  }
}

export async function loginUser(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) throw new Error('Kunde inte hämta användare');
    
    const users = await response.json();
    
    const foundUser = users.find(u => 
      u.email.toLowerCase() === email.trim().toLowerCase() && 
      u.password === password.trim()
    );

    return foundUser || null;
  } catch (error) {
    console.error('Inloggning misslyckades:', error);
    return null;
  }
}

// Lägger till en ny användare i db.json
export async function registerUser(userData) {
  try {
    const response = await fetch(`${BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Kunde inte skapa konto');
    return await response.json();
  } catch (error) {
    console.error('Registrering misslyckades:', error);
    return null;
  }
}