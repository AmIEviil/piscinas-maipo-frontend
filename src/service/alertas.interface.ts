export interface IAlertaCorreo {
  clave: string;
  nombre: string;
  descripcion: string;
  frecuencia: string;
  activa: boolean;
}

export interface IConfiguracionAlertas {
  /** False si al servidor le faltan las credenciales de correo. */
  correoConfigurado: boolean;
  destinatarios: string[];
  alertas: IAlertaCorreo[];
}
