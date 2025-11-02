

// Script global de animaciones con IntersectionObserver
export function iniciarAnimacionesScroll() {
  const elementos = document.querySelectorAll(".hidden");

  if (!elementos.length) return; // si no hay, no hace nada

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // agregamos una pequeña demora escalonada
          setTimeout(() => {
            entry.target.classList.add("mostrar");
            observer.unobserve(entry.target);
          }, i * 150);
        }
      });
    },
    { threshold: 0.7 }
  );

  elementos.forEach((el) => observer.observe(el));
}

// Espera a que cargue el DOM
window.addEventListener("DOMContentLoaded", iniciarAnimacionesScroll);
