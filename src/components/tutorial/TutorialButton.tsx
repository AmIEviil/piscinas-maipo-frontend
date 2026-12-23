import { useEffect, useRef } from "react";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import type { Driver } from "driver.js";
import { iniciarTutorial } from "./tutorial";
import type { PasoTutorial } from "./tutoriales";
import style from "./TutorialButton.module.css";

interface TutorialButtonProps {
  pasos: PasoTutorial[];
  /** Texto visible junto al ícono. Sin él, el botón es solo el ícono. */
  etiqueta?: string;
  /** Reemplaza el estilo por defecto, p. ej. en cabeceras de color. */
  className?: string;
}

/**
 * Botón de ayuda que inicia un tutorial. Dentro de un diálogo solo recorre ese
 * diálogo; fuera de uno, la vista completa.
 */
const TutorialButton = ({
  pasos,
  etiqueta,
  className = style.icono,
}: TutorialButtonProps) => {
  const tourRef = useRef<Driver | null>(null);

  useEffect(() => () => tourRef.current?.destroy(), []);

  return (
    <button
      type="button"
      className={className}
      aria-label="Ayuda: iniciar tutorial"
      title="Iniciar tutorial"
      onClick={(evento) => {
        tourRef.current = iniciarTutorial(pasos, evento.currentTarget);
      }}
    >
      <HelpOutlineIcon fontSize="small" aria-hidden />
      {etiqueta && <span className={style.etiqueta}>{etiqueta}</span>}
    </button>
  );
};

export default TutorialButton;
