
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const soundButton = document.getElementById("sound-toggle");
  const soundLabel = document.getElementById("sound-label");
  const audio = document.getElementById("ambient-audio");
  const navigationLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(
    "#inicio, #slender, #jeff, #liu, #videos, #acerca"
  );

  // Activar o desactivar el sonido ambiental.
  soundButton.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        soundLabel.textContent = "AMBIENTE: ON";
        soundButton.setAttribute("aria-pressed", "true");
      } catch (error) {
        soundLabel.textContent = "AUDIO NO DISPONIBLE";
        console.warn(
          "No se pudo reproducir el audio. Comprueba audio/ambiente.mp3.",
          error
        );
      }
    } else {
      audio.pause();
      soundLabel.textContent = "AMBIENTE: OFF";
      soundButton.setAttribute("aria-pressed", "false");
    }
  });

  // Marcar en el menú la sección visible.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            b.intersectionRatio - a.intersectionRatio
        );

      if (visibleSections.length === 0) return;

      const currentId = visibleSections[0].target.id;

      navigationLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${currentId}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }, {
      rootMargin: "-15% 0px -60% 0px",
      threshold: [0, 0.25, 0.5]
    });

    sections.forEach((section) => observer.observe(section));
  }
});
