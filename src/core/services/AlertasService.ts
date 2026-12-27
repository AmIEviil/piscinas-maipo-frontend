import type { IConfiguracionAlertas } from "../../service/alertas.interface";
import { ALERTAS_API } from "../api/alertas/api";
import apiClient from "../client/client";

export const alertasService = {
  getAlertas: async (): Promise<IConfiguracionAlertas> => {
    const response = await apiClient.get<IConfiguracionAlertas>(
      ALERTAS_API.alertas,
    );
    return response.data;
  },

  updateAlerta: async (clave: string, activa: boolean): Promise<void> => {
    await apiClient.put(ALERTAS_API.alerta.replace(":clave", clave), {
      activa,
    });
  },
};
