import { useEffect, useRef } from "react";
import { useRefetchStore } from "../store/refetchStore";

/**
 * Recarga el listado una vez cuando una mutacion lo pide y baja la bandera.
 *
 * La vista carga sus datos al montarse, asi que una bandera que venia puesta
 * desde otra vista solo se baja.
 */
export const useRecargar = (recargar: () => void) => {
  const shouldRefetch = useRefetchStore((state) => state.shouldRefetch);
  const setShouldRefetch = useRefetchStore((state) => state.setShouldRefetch);
  const montada = useRef(false);
  const recargarRef = useRef(recargar);
  recargarRef.current = recargar;

  useEffect(() => {
    const primeraVez = !montada.current;
    montada.current = true;
    if (!shouldRefetch) return;
    setShouldRefetch(false);
    if (!primeraVez) recargarRef.current();
  }, [shouldRefetch, setShouldRefetch]);
};
