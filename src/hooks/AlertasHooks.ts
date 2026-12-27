import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { alertasService } from "../core/services/AlertasService";
import { useSnackbar } from "../utils/snackBarHooks";

const ALERTAS_KEY = ["alertas"];

export const useAlertas = () =>
  useQuery({ queryKey: ALERTAS_KEY, queryFn: alertasService.getAlertas });

export const useUpdateAlerta = () => {
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();
  return useMutation({
    mutationFn: ({ clave, activa }: { clave: string; activa: boolean }) =>
      alertasService.updateAlerta(clave, activa),
    // Se espera la recarga: el interruptor sigue bloqueado hasta mostrar lo
    // que quedo guardado.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ALERTAS_KEY }),
    onError: () => {
      showSnackbar("No se pudo guardar el cambio de la alerta", "error");
    },
  });
};
