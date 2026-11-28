
document.addEventListener("DOMContentLoaded", () => {
  const viewer = document.getElementById("slender-viewer");
  const viewerImage = document.getElementById("viewer-image");
  const viewerCaption = document.getElementById("viewer-caption");
  const closeButton = document.getElementById("close-viewer");

  // Ampliar las imágenes de la galería.
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.dataset.fullImage;
      const thumbnail = item.querySelector("img");

      viewerImage.src = image;
      viewerImage.alt = thumbnail ? thumbnail.alt : "Imagen ampliada";
      viewerCaption.textContent = item.querySelector("span")?.textContent
        || "REGISTRO VISUAL";

      if (typeof viewer.showModal === "function") {
        viewer.showModal();
      }
    });
  });

  // Abrir cada nota como un documento ampliado.
  document.querySelectorAll(".note-card").forEach((note) => {
    note.addEventListener("click", () => {
      const number = note.dataset.note;

      viewerImage.removeAttribute("src");
      viewerImage.alt = `Documento recreado número ${number}`;
      viewerImage.style.display = "none";

      viewerCaption.textContent =
        `DOCUMENTO ${String(number).padStart(2, "0")} — RECREACIÓN FICTICIA`;

      if (typeof viewer.showModal === "function") {
        viewer.showModal();
      }
    });
  });

  // Cerrar el visor.
  closeButton.addEventListener("click", () => {
    viewer.close();
  });

  viewer.addEventListener("close", () => {
    viewerImage.style.display = "";
    viewerImage.removeAttribute("src");
  });

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
      viewer.close();
    }
  });

  // Cerrar con Escape lo gestiona automáticamente el elemento dialog.
});
