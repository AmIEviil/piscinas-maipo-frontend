import { driver, type Driver } from "driver.js";
import "driver.js/dist/driver.css";
import "./tutorial.css";
import type { PasoTutorial } from "./tutoriales";

/** "reparaciones > tabla" busca el ancla `tabla` dentro de `reparaciones`. */
export const selectorDeAncla = (ancla: string) =>
  ancla
    .split(" > ")
    .map((parte) => `[data-tour="${parte}"]`)
    .join(" ");

// Las hojas cerradas y las pestañas inactivas siguen montadas: existir en el
// DOM no basta para poder resaltarlas.
const esVisible = (elemento: Element) =>
  elemento.getClientRects().length > 0 &&
  getComputedStyle(elemento).visibility !== "hidden";

const buscarVisible = (raiz: ParentNode, ancla: string) =>
  Array.from(raiz.querySelectorAll(selectorDeAncla(ancla))).find(esVisible);

/**
 * Muestra los pasos cuyo elemento se ve en el diálogo de `boton` o, si no está
 * en uno, en la página. Lo que el usuario no tiene en pantalla (por rol,
 * pestaña o falta de datos) se omite y no cuenta en "Paso X de Y".
 */
export const iniciarTutorial = (
  pasos: PasoTutorial[],
  boton: HTMLElement,
): Driver => {
  const raiz = boton.closest('[role="dialog"]') ?? document;
  const visibles = pasos.flatMap(({ ancla, titulo, texto }) => {
    const element = ancla ? buscarVisible(raiz, ancla) : undefined;
    if (ancla && !element) return [];
    return [{ element, popover: { title: titulo, description: texto } }];
  });

  const escucha = new AbortController();
  const tour = driver({
    steps: visibles,
    animate: false,
    // El click fuera no cierra: es fácil perder el tutorial por un toque.
    overlayClickBehavior: "none",
    disableActiveInteraction: true,
    // El teclado se maneja abajo, antes que los diálogos.
    allowKeyboardControl: false,
    // "nearest" a lo ancho: centrar desplazaría contenedores con overflow
    // oculto, como la ficha del cliente, y cortaría su cabecera.
    scrollIntoView: { block: "center", inline: "nearest" },
    showProgress: true,
    progressText: "Paso {{current}} de {{total}}",
    nextBtnText: "Siguiente",
    prevBtnText: "Anterior",
    doneBtnText: "Terminar",
    closeBtnLabel: "Cerrar tutorial",
    onDestroyed: () => {
      escucha.abort();
      // Después de driver.js, que al cerrar también mueve el foco.
      queueMicrotask(() => boton.focus());
    },
  });

  // El tutorial se dibuja en <body>, fuera del diálogo abierto. Sin estas
  // capturas, ese diálogo se cerraría con Escape o con el click, y le quitaría
  // el foco al tutorial.
  const opciones = { capture: true, signal: escucha.signal };
  const detener = (evento: Event) => evento.stopPropagation();
  window.addEventListener("focus", detener, opciones);
  window.addEventListener("focusin", detener, opciones);
  window.addEventListener("mousedown", detener, opciones);
  window.addEventListener(
    "keydown",
    (evento) => {
      evento.stopImmediatePropagation();
      if (evento.key === "Escape") {
        evento.preventDefault();
        tour.destroy();
      } else if (evento.key === "ArrowRight" && !tour.isLastStep()) {
        tour.moveNext();
      } else if (evento.key === "ArrowLeft" && !tour.isFirstStep()) {
        tour.movePrevious();
      } else if (evento.key === "Tab") {
        evento.preventDefault();
        const botones = Array.from(
          document.querySelectorAll<HTMLButtonElement>(
            ".driver-popover button:not(:disabled)",
          ),
        ).filter(esVisible);
        const actual = botones.indexOf(
          document.activeElement as HTMLButtonElement,
        );
        const siguiente = evento.shiftKey
          ? actual <= 0
            ? botones.length - 1
            : actual - 1
          : (actual + 1) % botones.length;
        botones[siguiente]?.focus();
      }
    },
    opciones,
  );

  tour.drive();
  return tour;
};
