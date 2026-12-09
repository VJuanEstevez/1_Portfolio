// ticker.js — cinta de proyectos: cada X segundos toda la fila avanza
// exactamente un paso (ancho de card + gap), en bucle infinito y continuo.

const PAUSA = 2400; // ms con la card visible en su sitio
const DESLIZ = 700; // ms que dura el deslizamiento al siguiente paso

export function initTicker() {
  const rejilla = document.querySelector(".rejilla");
  if (!rejilla) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof rejilla.animate !== "function") return;

  const originales = [...rejilla.children];
  if (originales.length < 2) return;

  // Las copias son solo visuales: fuera del árbol accesible y del tabulador,
  // así el lector de pantalla y el teclado solo ven cada proyecto una vez.
  originales.forEach((tarjeta) => {
    const copia = tarjeta.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    copia.querySelectorAll("a, button").forEach((el) => el.setAttribute("tabindex", "-1"));
    rejilla.append(copia);
  });

  // Medida real del paso: ancho de la card + gap entre cards
  let paso = 0;
  let animacion = null;
  let hover = false; // pausa al pasar el ratón
  let foco = false; // foco de teclado dentro de la cinta

  function medir() {
    paso = originales[1].offsetLeft - originales[0].offsetLeft;
  }

  function construir() {
    medir();
    if (!paso) return;

    animacion?.cancel();
    const ciclo = PAUSA + DESLIZ;
    const total = originales.length * ciclo;

    // Keyframes: pausa (sin mover) → deslizamiento al siguiente paso.
    // ease-in-out solo en el tramo de movimiento.
    const keyframes = [{ offset: 0, transform: "translateX(0)", easing: "linear" }];
    for (let i = 0; i < originales.length; i++) {
      const x = -i * paso;
      keyframes.push({
        offset: (i * ciclo + PAUSA) / total,
        transform: `translateX(${x}px)`,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
      });
      keyframes.push({
        offset: ((i + 1) * ciclo) / total,
        transform: `translateX(${-(i + 1) * paso}px)`,
      });
    }

    animacion = rejilla.animate(keyframes, {
      duration: total,
      iterations: Infinity,
      easing: "linear",
    });
    estado();
  }

  // La cinta solo corre si la cara Proyectos está de frente y no hay
  // ninguna razón para detenerla (hover o foco de teclado).
  function estado() {
    if (!animacion) return;
    const activa = rejilla.closest(".cara")?.classList.contains("activa");
    if (activa && !hover && !foco) animacion.play();
    else animacion.pause();
    rejilla.classList.toggle("avanzando", !foco);
  }

  // Con foco de teclado la cinta se reposicia y habilita el scroll manual:
  // el foco y la posición visual vuelven a coincidir (el scroll del contenedor
  // trabaja sobre la posición de maquetación, no sobre el transform).
  function entrarFoco() {
    foco = true;
    if (animacion) {
      animacion.currentTime = 0;
      animacion.pause();
    }
    rejilla.scrollLeft = 0;
    estado();
  }

  function salirFoco() {
    foco = false;
    estado();
  }

  rejilla.addEventListener("mouseenter", () => {
    hover = true;
    estado();
  });
  rejilla.addEventListener("mouseleave", () => {
    hover = false;
    estado();
  });

  rejilla.addEventListener("focusin", entrarFoco);
  rejilla.addEventListener("focusout", () => {
    // El foco salta entre cards (focusout → focusin): solo sale si acaba
    // fuera de la cinta.
    requestAnimationFrame(() => {
      if (!rejilla.contains(document.activeElement)) salirFoco();
    });
  });

  // La cara Proyectos está activa en varios eventos, no solo al entrar en ella.
  window.addEventListener("portfolio:cara", estado);

  // El ancho de card depende del viewport (clamp con vw): al reflowear,
  // se vuelve a medir y se reconstruye la animación con el paso correcto.
  if ("ResizeObserver" in window) {
    let pendiente = false;
    new ResizeObserver(() => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        construir();
      });
    }).observe(rejilla);
  } else {
    window.addEventListener("resize", construir);
  }

  construir();
}
