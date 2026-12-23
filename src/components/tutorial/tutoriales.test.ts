import { describe, expect, it } from "vitest";
import { PAGE_ROUTES, topbarOptions } from "../../constant/routes";
import { TUTORIAL_DIALOGO, TUTORIAL_POR_RUTA } from "./tutoriales";

const fuentes = Object.values(
  import.meta.glob<string>("../**/*.tsx", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
).join("\n");

// Anclas literales, más los títulos que FormSection, ChartSection y
// AdvancedFiltersSheet publican como data-tour.
const anclas = new Set(
  [
    ...fuentes.matchAll(
      /(?:data-tour"?|\btitle|\btitulo)(?:=|: |=\{)"([^"]+)"/g,
    ),
  ].map((coincidencia) => coincidencia[1]),
);

describe("tutoriales", () => {
  it("cada vista del menú tiene tutorial, salvo Migraciones", () => {
    const sinTutorial = topbarOptions
      .map((opcion) => opcion.path)
      .filter((ruta) => !TUTORIAL_POR_RUTA[ruta]);
    expect(sinTutorial).toEqual([PAGE_ROUTES.Migraciones, PAGE_ROUTES.Login]);
  });

  // Si alguien renombra un elemento, el paso se omitiría sin ningún aviso.
  it("cada paso apunta a un ancla que existe en la interfaz", () => {
    const usadas = [
      ...Object.values(TUTORIAL_POR_RUTA),
      ...Object.values(TUTORIAL_DIALOGO),
    ]
      .flat()
      .flatMap((paso) => ("ancla" in paso ? paso.ancla!.split(" > ") : []));
    expect(usadas.filter((ancla) => !anclas.has(ancla))).toEqual([]);
  });

  it("cada diálogo con tutorial tiene su botón", () => {
    const sinBoton = Object.keys(TUTORIAL_DIALOGO).filter(
      (clave) => !fuentes.includes(`TUTORIAL_DIALOGO.${clave}`),
    );
    expect(sinBoton).toEqual([]);
  });
});
