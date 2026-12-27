import { Alert, Button, CircularProgress, Switch } from "@mui/material";
import { useAlertas, useUpdateAlerta } from "../../hooks/AlertasHooks";

export const BodyAlertas = () => {
  const { data, isPending, isError, refetch } = useAlertas();
  const updateAlerta = useUpdateAlerta();

  if (isPending) {
    return (
      <div className="flex justify-center p-8">
        <CircularProgress aria-label="Cargando alertas" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={() => refetch()}>
            Reintentar
          </Button>
        }
      >
        No se pudieron cargar las alertas.
      </Alert>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto p-4 flex flex-col gap-4 bg-white text-gray-900 shadow-md rounded-lg">
      <h1 className="text-2xl font-bold">Alertas por correo</h1>

      {!data.correoConfigurado && (
        <Alert severity="warning">
          El servidor no tiene configurada la cuenta de correo. Puedes elegir
          las alertas, pero no se enviará ninguna hasta que se configure.
        </Alert>
      )}

      <p className="m-0 wrap-anywhere" data-tour="alertas-destinatarios">
        <strong>Se envían a:</strong>{" "}
        {data.destinatarios.length > 0
          ? data.destinatarios.join(", ")
          : "no hay administradores activos con correo."}
      </p>

      <ul
        className="m-0! p-0! list-none divide-y divide-gray-200"
        data-tour="alertas-lista"
      >
        {data.alertas.map((alerta) => (
          <li key={alerta.clave}>
            <label className="flex! items-center justify-between gap-4 py-4 cursor-pointer">
              <span className="min-w-0 flex flex-col">
                <span className="font-semibold">{alerta.nombre}</span>
                <span>{alerta.descripcion}</span>
                <span className="text-gray-600">{alerta.frecuencia}</span>
              </span>
              <Switch
                checked={alerta.activa}
                disabled={updateAlerta.isPending}
                onChange={(_, activa) =>
                  updateAlerta.mutate({ clave: alerta.clave, activa })
                }
              />
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};
