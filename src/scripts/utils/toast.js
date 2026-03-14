export function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
  
    document.body.appendChild(toast);
  
    // Animera in
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
  
    // HÄR ÄR TIDSINSTÄLLNINGEN: Den står kvar i 4 sekunder (4000ms) innan den åker upp
    setTimeout(() => {
      toast.classList.remove('show');
      // Ta bort elementet 0.4 sekunder senare när animationen är klar
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4000); 
  }