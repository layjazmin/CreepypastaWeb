
document.addEventListener("DOMContentLoaded", () => {

    const viewer = document.getElementById("jeff-viewer");
    const viewerImage = document.getElementById("jeff-viewer-image");
    const viewerCaption = document.getElementById("jeff-viewer-caption");
    const viewerText = document.getElementById("jeff-viewer-text");
    const closeButton = document.getElementById("jeff-close");

    const galleryItems = document.querySelectorAll(".jeff-gallery-item");
    const fileItems = document.querySelectorAll(".jeff-file");


    // =====================================
    // DOCUMENTOS FICTICIOS
    // =====================================

    const files = {

        1: {
            title: "ARCHIVO 001 // EL ROSTRO",

            text: `
                <p>
                    La representación visual más conocida de Jeff the Killer
                    presenta una figura humanoide de apariencia pálida,
                    cabello oscuro y una sonrisa exagerada.
                </p>

                <p>
                    La expresión facial constituye el elemento más
                    reconocible de la leyenda. Su apariencia ha sido
                    reinterpretada en múltiples ilustraciones y
                    adaptaciones de internet.
                </p>

                <p>
                    <strong>Estado del registro:</strong>
                    Representación ficticia.
                </p>
            `
        },


        2: {
            title: "ARCHIVO 002 // LA FRASE",

            text: `
                <p>
                    "Go to sleep" es una expresión asociada al personaje
                    y difundida junto con distintas versiones del relato.
                </p>

                <p>
                    La frase se convirtió en una referencia recurrente
                    dentro de la comunidad creepypasta y aparece en
                    ilustraciones, videos y recreaciones.
                </p>

                <p>
                    <strong>Estado del registro:</strong>
                    Elemento narrativo.
                </p>
            `
        },


        3: {
            title: "ARCHIVO 003 // EL ORIGEN",

            text: `
                <p>
                    El origen de Jeff the Killer está relacionado con
                    relatos de terror publicados y compartidos por
                    usuarios de internet.
                </p>

                <p>
                    A lo largo de los años surgieron diversas versiones
                    de su historia, con cambios en sus circunstancias,
                    personajes y acontecimientos.
                </p>

                <p>
                    No existe una única versión que pueda considerarse
                    un registro histórico real.
                </p>

                <p>
                    <strong>Estado del registro:</strong>
                    Leyenda digital.
                </p>
            `
        },


        4: {
            title: "ARCHIVO 004 // LA IMAGEN",

            text: `
                <p>
                    La imagen asociada a Jeff the Killer es uno de los
                    principales motivos de su popularidad.
                </p>

                <p>
                    Su estética de rostro pálido, ojos oscuros y sonrisa
                    artificial se convirtió en una representación
                    característica del horror de internet.
                </p>

                <p>
                    Distintas versiones visuales han circulado desde
                    entonces, muchas de ellas modificadas o recreadas
                    por usuarios.
                </p>

                <p>
                    <strong>Estado del registro:</strong>
                    Imagen de origen digital.
                </p>
            `
        }

    };


    // =====================================
    // ABRIR VISOR
    // =====================================

    function openViewer() {

        if (!viewer.open) {
            viewer.showModal();
        }

    }


    // =====================================
    // GALERÍA
    // =====================================

    galleryItems.forEach(item => {

        item.addEventListener("click", () => {

            const imagePath = item.dataset.image;
            const caption = item.dataset.caption;

            viewerImage.src = imagePath;
            viewerImage.alt = caption || "Imagen de archivo";

            viewerCaption.textContent = caption || "";

            viewerText.innerHTML = "";

            viewerImage.style.display = "block";

            openViewer();

        });

    });


    // =====================================
    // ARCHIVOS
    // =====================================

    fileItems.forEach(item => {

        item.addEventListener("click", () => {

            const fileNumber = item.dataset.file;
            const file = files[fileNumber];

            if (!file) return;

            viewerImage.src = "";
            viewerImage.alt = "";

            viewerImage.style.display = "none";

            viewerCaption.textContent = file.title;

            viewerText.innerHTML = file.text;

            openViewer();

        });

    });


    // =====================================
    // CERRAR VISOR
    // =====================================

    closeButton.addEventListener("click", () => {
        viewer.close();
    });


    // Cerrar al hacer clic fuera de la ventana

    viewer.addEventListener("click", event => {

        if (event.target === viewer) {
            viewer.close();
        }

    });


    // Limpiar contenido al cerrar

    viewer.addEventListener("close", () => {

        viewerImage.src = "";
        viewerImage.alt = "";

        viewerImage.style.display = "block";

        viewerCaption.textContent = "";
        viewerText.innerHTML = "";

    });


    // =====================================
    // EFECTO DE TEXTO / GLITCH
    // =====================================

    const heroTitle = document.querySelector(".jeff-hero h1");

    if (heroTitle) {

        heroTitle.addEventListener("mouseenter", () => {
            heroTitle.classList.add("jeff-glitch");
        });

        heroTitle.addEventListener("mouseleave", () => {
            heroTitle.classList.remove("jeff-glitch");
        });

    }


});
