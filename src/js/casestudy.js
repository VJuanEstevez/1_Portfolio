// casestudy.js — muestra el case study de cada proyecto en un modal nativo.
const casos = {
  DeskPRO: {
    problema:
      "Centralizar tareas, tiempo y notas en un solo lugar sin depender de servicios externos.",
    solucion:
      "Dashboard modular con widgets de calendario, pomodoro, clima, tareas, notas y generador de contraseñas.",
    stack: "JavaScript · Vite · localStorage",
    funcionalidades: "Gestión de tareas, pomodoro, notas, clima y generación de contraseñas.",
    decisiones: "Persistencia local, sin backend y componentes reutilizables.",
    resultado: "Productividad offline con datos privados del usuario.",
  },
  "Secretos de claqueta": {
    problema: "Explorar curiosidades de cine de forma visual y organizada.",
    solucion: "Galería de películas con pósters y cinco secretos de rodaje usando datos de TMDB.",
    stack: "JavaScript · Vite · TMDB API",
    funcionalidades: "Búsqueda, fichas de película y secretos de rodaje.",
    decisiones: "Consumo de API pública y caché en memoria.",
    resultado: "Experiencia inmersiva y educativa sobre cine.",
  },
  BlaBlaNotes: {
    problema: "Tomar notas rápidas sin teclado, sobre todo en móvil.",
    solucion: "Notas por voz o teclado guardadas solo en el dispositivo.",
    stack: "JavaScript · Vite · Web Speech API",
    funcionalidades: "Dictado, edición, listas y persistencia local.",
    decisiones: "Privacidad (sin servidor) y fallback a teclado.",
    resultado: "Captura rápida y disponible offline.",
  },
  PicGallery: {
    problema: "Organizar colecciones de imágenes sin servicios en la nube.",
    solucion: "Archivo visual con carpetas, metadatos, favoritos y lightbox.",
    stack: "JavaScript · Vite · localStorage",
    funcionalidades: "Subida, carpetas, favoritos y lightbox.",
    decisiones: "Almacenamiento local y UX tipo galería.",
    resultado: "Gestión visual sin dependencias externas.",
  },
  "Armin van Buuren": {
    problema: "Homenajear al artista con contenido y audio interactivo.",
    solucion: "Trayectoria, sesiones imprescindibles, sus diez temas y un ecualizador animado.",
    stack: "JavaScript · Vite · CSS3",
    funcionalidades: "Navegación por secciones, animaciones y visualizador de audio.",
    decisiones: "Animaciones con CSS y audio con HTML5.",
    resultado: "Experiencia visual atractiva y fluida.",
  },
  "Find That Tune": {
    problema: "Crear un juego de adivinar canciones.",
    solucion: "Escucha un fragmento y acierta título y artista.",
    stack: "JavaScript · Vite · Web Audio",
    funcionalidades: "Reproducción de fragmentos, puntuación y pistas.",
    decisiones: "Audio en el cliente, sin backend.",
    resultado: "Entretenimiento interactivo y ligero.",
  },
};

const etiquetas = {
  problema: "Problema",
  solucion: "Solución",
  stack: "Stack",
  funcionalidades: "Funcionalidades",
  decisiones: "Decisiones",
  resultado: "Resultado",
};

export function initCaseStudy() {
  const dialogo = document.getElementById("caso-estudio");
  if (!dialogo) return;
  const contenido = dialogo.querySelector(".caso__contenido");
  const cerrar = dialogo.querySelector(".caso__cerrar");

  function abrir(titulo) {
    const caso = casos[titulo];
    if (!caso || !contenido) return;
    contenido.innerHTML = "";
    const h2 = document.createElement("h2");
    h2.id = "caso-titulo";
    h2.textContent = titulo;
    contenido.append(h2);
    for (const clave of Object.keys(etiquetas)) {
      const bloque = document.createElement("div");
      bloque.className = "caso__bloque";
      const dt = document.createElement("h3");
      dt.textContent = etiquetas[clave];
      const dd = document.createElement("p");
      dd.textContent = caso[clave];
      bloque.append(dt, dd);
      contenido.append(bloque);
    }
    dialogo.showModal();
  }

  // Delegación de eventos: los botones clonados por la cinta también abren
  // el modal sin necesidad de re-enlazar nada.
  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest?.(".tarjeta__caso");
    if (!boton) return;
    const tarjeta = boton.closest(".tarjeta");
    const titulo = tarjeta?.querySelector("h3")?.textContent?.trim();
    if (titulo) abrir(titulo);
  });

  cerrar?.addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });
}
