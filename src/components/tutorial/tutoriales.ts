import { PAGE_ROUTES } from "../../constant/routes";

export interface PasoTutorial {
  /**
   * Valor de `data-tour` del elemento a resaltar; "a > b" busca b dentro de a.
   * Sin ancla, el paso se muestra al centro de la pantalla.
   */
  ancla?: string;
  titulo: string;
  /** driver.js lo dibuja como HTML: nunca interpolar datos aquí. */
  texto: string;
}

const inicio: PasoTutorial[] = [
  {
    titulo: "Inicio",
    texto:
      "Aquí ves de un vistazo cómo están el stock y las mantenciones de la semana. Avanza con Siguiente o con las flechas del teclado, y sal cuando quieras con Escape.",
  },
  {
    ancla: "indicadores",
    titulo: "Resumen del día",
    texto:
      "Stock disponible, productos bajo el mínimo, cumplimiento semanal y mantenciones pendientes de hoy. Si hay productos bajo el mínimo, toca esa tarjeta para preparar una solicitud.",
  },
  {
    ancla: "Productos",
    titulo: "Productos",
    texto:
      "Muestra cuánto queda de cada tipo de producto. En la vista Medidores, cada tarjeta permite ir al inventario o solicitar ese producto.",
  },
  {
    ancla: "Productos > vista-grafico",
    titulo: "Cambiar el gráfico",
    texto:
      "Elige cómo ver los mismos datos: Medidores, Barras, Reparto o Tabla. Tu elección queda guardada en este dispositivo.",
  },
  {
    ancla: "Mantenciones",
    titulo: "Mantenciones de la semana",
    texto:
      "Compara las mantenciones programadas con las realizadas en cada día. También puedes cambiar el tipo de gráfico.",
  },
  {
    ancla: "letra",
    titulo: "Tamaño de letra",
    texto:
      "Con A− y A+ achicas o agrandas el texto de toda la aplicación. Se recuerda para la próxima vez.",
  },
  {
    ancla: "notificaciones",
    titulo: "Notificaciones",
    texto:
      "Activa aquí los avisos en este dispositivo para recibirlos aunque no tengas la aplicación abierta.",
  },
  {
    ancla: "menu",
    titulo: "Menú",
    texto:
      "Desde aquí cambias de vista o cierras sesión. Solo aparecen las vistas disponibles para tu rol.",
  },
  {
    ancla: "ayuda",
    titulo: "Ayuda",
    texto:
      "Este botón inicia el tutorial de la vista en la que estés. Los formularios y la ficha del cliente tienen su propio botón de ayuda.",
  },
];

const clientes: PasoTutorial[] = [
  {
    titulo: "Clientes",
    texto:
      "Aquí buscas clientes, abres su ficha para registrar mantenciones y mantienes sus datos al día.",
  },
  {
    ancla: "filtros",
    titulo: "Buscar clientes",
    texto:
      "Filtra por nombre, día de mantención o ruta. El nombre busca desde la tercera letra. En celular, toca primero “Mostrar filtros”.",
  },
  {
    ancla: "busqueda-avanzada",
    titulo: "Búsqueda avanzada",
    texto:
      "Agrega teléfono, dirección, comuna y periodicidad. El número junto al botón indica cuántos de esos filtros están activos.",
  },
  {
    ancla: "filtros-acciones",
    titulo: "Limpiar y agregar",
    texto:
      "El basurero quita todos los filtros. El signo + abre el formulario para crear un cliente.",
  },
  {
    ancla: "tabla",
    titulo: "Listado",
    texto:
      "Los clientes aparecen agrupados. En computador, usa las flechas de los títulos para ordenar por esa columna.",
  },
  {
    ancla: "tabla-grupo",
    titulo: "Grupos y selección",
    texto:
      "Toca el nombre del grupo para abrirlo o cerrarlo. La casilla selecciona el grupo completo; también puedes marcar clientes uno por uno.",
  },
  {
    ancla: "tabla-acciones",
    titulo: "Acciones de cada cliente",
    texto:
      "El ojo abre la ficha, donde se registran mantenciones y pagos. El lápiz edita los datos. El basurero elimina al cliente, con una confirmación previa.",
  },
  {
    ancla: "seleccion",
    titulo: "Clientes seleccionados",
    texto:
      "Toca el aviso para recorrer sus fichas una por una. Si ves una flecha al lado, abre los cambios para todos a la vez: periodicidad, día, ruta o valor.",
  },
];

const inventario: PasoTutorial[] = [
  {
    titulo: "Inventario",
    texto:
      "Aquí controlas los productos, su stock y sus precios. Los productos usados en una mantención se descuentan solos de este stock.",
  },
  {
    ancla: "stock-bajo",
    titulo: "Aviso de stock bajo",
    texto:
      "Lista los productos que llegaron a su alerta mínima. Puedes cerrarlo con la X.",
  },
  {
    ancla: "filtros",
    titulo: "Buscar productos",
    texto:
      "Busca por nombre, desde la tercera letra, o filtra por tipo de producto.",
  },
  {
    ancla: "filtros-acciones",
    titulo: "Agregar",
    texto:
      "Crea un producto nuevo o un tipo de producto. El tipo sirve para agrupar, así que conviene crearlo antes que sus productos.",
  },
  {
    ancla: "tabla",
    titulo: "Listado de productos",
    texto:
      "Muestra tipo, cantidad disponible y valor unitario. La etiqueta roja “Stock bajo” marca lo que hay que reponer.",
  },
  {
    ancla: "tabla-acciones",
    titulo: "Acciones de cada producto",
    texto:
      "El ojo muestra el detalle y el historial de precios. El lápiz edita el producto, incluida su cantidad. El basurero lo elimina, con una confirmación previa.",
  },
];

// Las dos pestañas comparten tutorial: solo se muestran los pasos de la que
// está abierta. También lo usa /revestimiento, que no tiene pestañas.
const trabajos: PasoTutorial[] = [
  {
    ancla: "pestanas",
    titulo: "Trabajos",
    texto:
      "Los trabajos se dividen en Revestimientos y Reparaciones. Este tutorial explica la pestaña abierta: cambia de pestaña e inícialo de nuevo para ver la otra.",
  },
  {
    ancla: "revestimientos > filtros-acciones",
    titulo: "Crear un revestimiento",
    texto:
      "El signo + abre el formulario para preparar un proyecto nuevo, con sus medidas y costos.",
  },
  {
    ancla: "revestimientos > tabla",
    titulo: "Proyectos de revestimiento",
    texto:
      "Cada fila muestra el cliente, la fecha, el tipo de revestimiento, el valor total y los extras.",
  },
  {
    ancla: "revestimientos > tabla-acciones",
    titulo: "Acciones de cada proyecto",
    texto:
      "El ojo abre el detalle, desde donde se genera la propuesta en PDF. El lápiz edita y el basurero elimina, con una confirmación previa.",
  },
  {
    ancla: "reparaciones > filtros",
    titulo: "Buscar y crear reparaciones",
    texto:
      "Busca por el nombre del cliente. Con “Crear reparación” registras un trabajo nuevo.",
  },
  {
    ancla: "reparaciones > tabla",
    titulo: "Reparaciones",
    texto:
      "Cada fila muestra el cliente, la fecha de ingreso, el estado, el costo y la descripción del trabajo.",
  },
  {
    ancla: "reparaciones > tabla-acciones",
    titulo: "Acciones de cada reparación",
    texto:
      "El ojo muestra el detalle completo. El lápiz edita y el basurero elimina, con una confirmación previa.",
  },
];

const empleados: PasoTutorial[] = [
  {
    titulo: "Empleados",
    texto: "Aquí mantienes los datos personales y de contrato del equipo.",
  },
  {
    ancla: "filtros",
    titulo: "Buscar empleados",
    texto: "Filtra por nombre, apellido, teléfono o grupo de trabajo.",
  },
  {
    ancla: "filtros-acciones",
    titulo: "Limpiar y agregar",
    texto:
      "El basurero quita los filtros. El signo + abre el formulario para agregar un empleado.",
  },
  {
    ancla: "tabla",
    titulo: "Listado de empleados",
    texto:
      "Muestra contacto, grupo, tipo de contrato y estado. En computador, algunas columnas se pueden ordenar con las flechas del título.",
  },
  {
    ancla: "tabla-acciones",
    titulo: "Acciones de cada empleado",
    texto:
      "El ojo muestra los datos sin modificarlos, el lápiz los edita y el basurero elimina, con una confirmación previa.",
  },
];

const vehiculos: PasoTutorial[] = [
  {
    titulo: "Vehículos",
    texto:
      "Aquí llevas el registro de los vehículos, su kilometraje, su última mantención y sus documentos.",
  },
  {
    ancla: "filtros",
    titulo: "Buscar vehículos",
    texto: "Filtra por placa, marca, modelo, color o estado.",
  },
  {
    ancla: "filtros-acciones",
    titulo: "Limpiar y agregar",
    texto:
      "El basurero quita los filtros. El signo + abre el formulario para agregar un vehículo.",
  },
  {
    ancla: "tabla",
    titulo: "Listado de vehículos",
    texto:
      "Muestra los datos principales. En computador, algunas columnas se pueden ordenar con las flechas del título.",
  },
  {
    ancla: "tabla-acciones",
    titulo: "Acciones de cada vehículo",
    texto:
      "El ojo muestra los datos y documentos, el lápiz los edita y el basurero elimina, con una confirmación previa.",
  },
];

const usuarios: PasoTutorial[] = [
  {
    titulo: "Usuarios",
    texto:
      "Aquí ves quiénes tienen acceso a la aplicación y con qué rol.",
  },
  {
    ancla: "tabla",
    titulo: "Listado de usuarios",
    texto:
      "Muestra el nombre de usuario, el email, el rol, si la cuenta está activa y su último acceso.",
  },
  {
    ancla: "tabla-acciones",
    titulo: "Eliminar un usuario",
    texto:
      "Cuidado con el basurero: elimina al usuario de inmediato, sin pedir confirmación.",
  },
];

const alertas: PasoTutorial[] = [
  {
    titulo: "Alertas por correo",
    texto: "Aquí eliges qué avisos automáticos envía la aplicación por correo.",
  },
  {
    ancla: "alertas-destinatarios",
    titulo: "Quién las recibe",
    texto: "Los administradores activos que tienen un correo registrado.",
  },
  {
    ancla: "alertas-lista",
    titulo: "Activar o desactivar",
    texto:
      "Cada interruptor se guarda al tocarlo y vale para todos los destinatarios.",
  },
];

/** Tutorial de cada vista. Migraciones queda fuera a propósito. */
export const TUTORIAL_POR_RUTA: Record<string, PasoTutorial[]> = {
  "/": inicio,
  [PAGE_ROUTES.Clientes]: clientes,
  [PAGE_ROUTES.Inventario]: inventario,
  [PAGE_ROUTES.Trabajos]: trabajos,
  [PAGE_ROUTES.Revestimiento]: trabajos,
  [PAGE_ROUTES.Empleados]: empleados,
  [PAGE_ROUTES.Vehiculos]: vehiculos,
  [PAGE_ROUTES.Usuarios]: usuarios,
  [PAGE_ROUTES.Alertas]: alertas,
};

/** Tutoriales de los diálogos; cada uno tiene su botón en la cabecera. */
export const TUTORIAL_DIALOGO = {
  // Como en Trabajos, solo se muestran los pasos de la pestaña abierta.
  fichaCliente: [
    {
      ancla: "cliente-datos",
      titulo: "Ficha del cliente",
      texto:
        "Los datos más importantes siempre a la vista: día de mantención, valor por visita, ruta y tipo de piscina.",
    },
    {
      ancla: "cliente-acciones",
      titulo: "Accesos rápidos",
      texto:
        "“Cómo llegar” abre la dirección en Google Maps y “Ver reparaciones” muestra los trabajos del cliente. Si tu rol lo permite, también puedes generar la boleta del mes.",
    },
    {
      ancla: "cliente-pestanas",
      titulo: "Secciones",
      texto:
        "Este tutorial explica la sección abierta. Cambia de sección e inícialo de nuevo para conocer las demás.",
    },
    {
      ancla: "cliente-meses",
      titulo: "Elegir el mes",
      texto:
        "Mantenciones y Cobros muestran un mes a la vez. Cada mes indica cuántas visitas están hechas.",
    },
    {
      ancla: "cliente-registrar",
      titulo: "Registrar",
      texto:
        "En Mantenciones registra una visita; en Cobros, un pago. Se abre un formulario con su propio botón de ayuda.",
    },
    {
      ancla: "cliente-visitas",
      titulo: "Visitas del mes",
      texto:
        "Primero las registradas, con su estado, pago y productos. Después, las programadas: con “Registrar esta visita” se abre el formulario con la fecha ya puesta.",
    },
    {
      ancla: "cliente-estado-mes",
      titulo: "Estado del mes",
      texto:
        "Resume las visitas hechas, el total de mantenciones y productos, lo pagado y lo pendiente.",
    },
    {
      ancla: "cobros-lista",
      titulo: "Pagos del mes",
      texto:
        "Aquí aparecen los pagos registrados, con la opción de ver su comprobante.",
    },
    {
      ancla: "cobros-resumen",
      titulo: "Cobranza del mes",
      texto:
        "Compara el total del mes con lo pagado y lista las visitas que siguen sin pago.",
    },
    {
      ancla: "ficha-barra",
      titulo: "Editar la ficha",
      texto:
        "Si tu rol lo permite, “Editar ficha” habilita todos los campos. Nada cambia hasta que presionas “Guardar cambios”.",
    },
    {
      ancla: "ficha-datos",
      titulo: "Datos del cliente",
      texto: "Contacto, dirección y condiciones del servicio.",
    },
    {
      ancla: "historial-lista",
      titulo: "Historial de cambios",
      texto:
        "Muestra qué dato cambió, su valor anterior y el nuevo, quién lo hizo y cuándo.",
    },
    {
      ancla: "cliente-navegacion",
      titulo: "Recorrer los seleccionados",
      texto:
        "Con Anterior y Siguiente pasas por las fichas de los clientes que seleccionaste, sin volver al listado.",
    },
  ],
  mantencion: [
    {
      ancla: "mant-fecha",
      titulo: "Fecha de la visita",
      texto: "Elige el día en que se hizo, o debía hacerse, la mantención.",
    },
    {
      ancla: "mant-realizada",
      titulo: "¿Se realizó?",
      texto:
        "Marca si la mantención se hizo. Las visitas no realizadas no suman al total del mes.",
    },
    {
      ancla: "mant-pago",
      titulo: "¿El cliente pagó?",
      texto:
        "Indica si pagó esta visita. Si tu rol puede registrar pagos, al guardar se abrirá el formulario del pago.",
    },
    {
      ancla: "mant-productos",
      titulo: "Productos utilizados",
      texto:
        "Elige el producto, indica la cantidad y presiona “Agregar producto”. Al guardar se descuentan del inventario, y no puedes usar más de lo que hay en stock.",
    },
    {
      ancla: "mant-observaciones",
      titulo: "Observaciones",
      texto: "Anota lo que convenga recordar de la visita. Es opcional.",
    },
    {
      ancla: "mant-total",
      titulo: "Total de la visita",
      texto: "Suma el valor de la mantención y los productos agregados.",
    },
    {
      ancla: "hoja-pie",
      titulo: "Guardar",
      texto:
        "“Cancelar” cierra sin guardar. Para guardar, la visita debe estar realizada o tener al menos un producto.",
    },
  ],
  pago: [
    {
      ancla: "pago-visitas",
      titulo: "Visitas que cubre el pago",
      texto:
        "Marca una o más visitas. Solo aparecen las del mes que aún no tienen pago.",
    },
    {
      ancla: "pago-fecha",
      titulo: "Fecha del pago",
      texto: "Elige el día en que se recibió el pago.",
    },
    {
      ancla: "pago-monto",
      titulo: "Monto recibido",
      texto:
        "Se calcula con las visitas marcadas. Si el cliente pagó otro monto, escríbelo aquí.",
    },
    {
      ancla: "pago-comprobante",
      titulo: "Comprobante",
      texto: "Puedes adjuntar una foto o un PDF. Es opcional.",
    },
    {
      ancla: "hoja-pie",
      titulo: "Guardar el pago",
      texto:
        "Necesitas una fecha y un monto mayor a cero. Si vienes de registrar una mantención, puedes omitir este paso: la visita ya quedó guardada.",
    },
  ],
  busquedaAvanzada: [
    {
      ancla: "Identificación",
      titulo: "Identificación",
      texto: "Busca por nombre o teléfono, desde el tercer carácter.",
    },
    {
      ancla: "Ubicación",
      titulo: "Ubicación",
      texto: "Filtra por dirección o comuna.",
    },
    {
      ancla: "Servicio",
      titulo: "Servicio",
      texto: "Filtra por día de mantención o por periodicidad de visitas.",
    },
    {
      ancla: "Ruta y estado",
      titulo: "Ruta y estado",
      texto:
        "Filtra por ruta. Si tu rol lo permite, también puedes ver los clientes inactivos.",
    },
    {
      ancla: "hoja-pie",
      titulo: "Ver los resultados",
      texto:
        "Los filtros se aplican al instante. “Listo” solo cierra esta ventana y “Limpiar filtros” los quita todos.",
    },
  ],
  cliente: [
    {
      ancla: "Datos personales",
      titulo: "Datos personales",
      texto: "Nombre y teléfono son obligatorios. El email es opcional.",
    },
    {
      ancla: "Ubicación",
      titulo: "Ubicación",
      texto:
        "La dirección y la comuna se usan para “Cómo llegar”. La ruta agrupa a los clientes del recorrido y puede quedar vacía.",
    },
    {
      ancla: "Servicio",
      titulo: "Servicio",
      texto:
        "Define el tipo de piscina, el valor por visita, el día y la periodicidad. Con el día y la periodicidad se programan las visitas del mes.",
    },
    {
      ancla: "Adicional",
      titulo: "Adicional",
      texto:
        "Agrega una observación si hace falta. Al editar un cliente, aquí también puedes dejarlo activo o inactivo.",
    },
    {
      ancla: "form-pie",
      titulo: "Guardar",
      texto:
        "El botón se habilita cuando completas los campos marcados con *. “Cancelar” cierra sin guardar.",
    },
  ],
  producto: [
    {
      ancla: "Producto",
      titulo: "Producto",
      texto: "Escribe el nombre y elige a qué tipo pertenece.",
    },
    {
      ancla: "Stock y precio",
      titulo: "Stock y precio",
      texto:
        "Indica la cantidad disponible y el valor por unidad. Con la alerta mínima, el producto se marca como “Stock bajo” al llegar a esa cantidad.",
    },
    {
      ancla: "Tipo de producto",
      titulo: "Tipo de producto",
      texto:
        "Escribe el nombre del tipo. Después podrás elegirlo al crear productos y al filtrar el inventario.",
    },
    {
      ancla: "form-pie",
      titulo: "Guardar",
      texto:
        "El botón se habilita cuando completas los campos marcados con *. “Cancelar” cierra sin guardar.",
    },
  ],
  reparacion: [
    {
      ancla: "Cliente",
      titulo: "Cliente",
      texto: "Búscalo por nombre y elígelo de la lista.",
    },
    {
      ancla: "Fechas",
      titulo: "Fechas",
      texto:
        "Indica cuándo ingresó la solicitud y cuándo se hace el trabajo.",
    },
    {
      ancla: "Detalles del trabajo",
      titulo: "Detalles del trabajo",
      texto: "Describe qué se va a reparar y qué materiales se usarán.",
    },
    {
      ancla: "Costos y garantía",
      titulo: "Costos y garantía",
      texto:
        "El costo interno es lo que gasta la empresa y el valor cliente es lo que se cobra. Ambos pueden ser 0. La garantía es opcional.",
    },
    {
      ancla: "form-pie",
      titulo: "Guardar",
      texto:
        "Si falta un dato obligatorio, se indica junto al campo. “Cancelar” cierra sin guardar.",
    },
  ],
  revestimiento: [
    {
      ancla: "Información general",
      titulo: "Información general",
      texto: "Elige el cliente y la fecha de la propuesta.",
    },
    {
      ancla: "Dimensiones de la piscina",
      titulo: "Dimensiones",
      texto:
        "Ingresa largo, ancho y profundidades en metros. La profundidad promedio, el área y el volumen se calculan solos.",
    },
    {
      ancla: "Costos y revestimiento",
      titulo: "Costos",
      texto:
        "Elige el tipo de revestimiento e ingresa el valor por m², la mano de obra, los materiales y el porcentaje de ganancia. El costo total y el valor para el cliente se calculan solos.",
    },
    {
      ancla: "Detalles y fechas",
      titulo: "Detalles y fechas",
      texto:
        "Agrega observaciones, la garantía y las fechas de inicio y término de la obra.",
    },
    {
      ancla: "Imágenes del proyecto",
      titulo: "Imágenes",
      texto: "Sube una o varias fotos. Puedes quitar cualquiera con su basurero.",
    },
    {
      ancla: "Extras",
      titulo: "Extras",
      texto:
        "Agrega trabajos adicionales con su valor. Se suman al total del cliente, sin aplicarles el porcentaje de ganancia.",
    },
    {
      ancla: "form-pie",
      titulo: "Guardar",
      texto:
        "Guarda el proyecto. Después podrás generar la propuesta en PDF desde su detalle.",
    },
  ],
  detalleRevestimiento: [
    {
      ancla: "propuesta-pdf",
      titulo: "Propuesta en PDF",
      texto:
        "Genera la propuesta y revísala en pantalla. Al presionar “Aprobar” queda guardada en el proyecto.",
    },
    {
      ancla: "propuesta-detalle",
      titulo: "Detalle del proyecto",
      texto:
        "Reúne los datos del cliente, las medidas, los costos y las fechas. Desplázate hacia abajo para ver todo.",
    },
    {
      ancla: "propuesta-total",
      titulo: "Valor total",
      texto: "Muestra el valor del revestimiento, los extras y el total del cliente.",
    },
  ],
  empleado: [
    {
      ancla: "Información personal",
      titulo: "Información personal",
      texto:
        "Nombres, apellidos y RUT. El dígito verificador va en su propio campo.",
    },
    {
      ancla: "Contacto",
      titulo: "Contacto",
      texto: "Teléfono, dirección y email. El email es opcional.",
    },
    {
      ancla: "Datos laborales",
      titulo: "Datos laborales",
      texto:
        "Fechas y tipo de contrato, sueldo, grupo y estado. Deja vacía la fecha de término si el contrato no la tiene.",
    },
    {
      ancla: "Notas",
      titulo: "Notas",
      texto: "Espacio opcional para cualquier información adicional.",
    },
    {
      ancla: "form-pie",
      titulo: "Terminar",
      texto:
        "“Guardar” registra los datos y “Cancelar” los descarta. Si solo estás viendo el registro, aparece únicamente “Cerrar”.",
    },
  ],
  vehiculo: [
    {
      ancla: "Información vehículo",
      titulo: "Información del vehículo",
      texto: "Marca, modelo, placa, color y año.",
    },
    {
      ancla: "Uso y mantención",
      titulo: "Uso y mantención",
      texto: "Registra el kilometraje y la última mantención.",
    },
    {
      ancla: "Documentos",
      titulo: "Documentos",
      texto:
        "Adjunta los documentos del vehículo. Los que ya están guardados se pueden descargar desde aquí.",
    },
    {
      ancla: "form-pie",
      titulo: "Terminar",
      texto:
        "“Guardar” registra los datos y “Cancelar” los descarta. Si solo estás viendo el registro, aparece únicamente “Cerrar”.",
    },
  ],
  cambioMasivo: [
    {
      ancla: "masivo-campo",
      titulo: "Elegir el nuevo valor",
      texto:
        "El valor que elijas se aplicará a todos los clientes seleccionados.",
    },
    {
      ancla: "masivo-confirmar",
      titulo: "Revisar el cambio",
      texto:
        "Comprueba el valor anterior, el nuevo y la cantidad de clientes antes de confirmar.",
    },
    {
      ancla: "masivo-pie",
      titulo: "Confirmar",
      texto:
        "El cambio se confirma en dos pasos: nada se modifica hasta que presionas “Sí, confirmar cambio”.",
    },
  ],
  cambioValor: [
    {
      ancla: "valor-tipo",
      titulo: "Tipo de alza",
      texto: "Elige si vas a sumar un monto fijo o un porcentaje.",
    },
    {
      ancla: "valor-cantidad",
      titulo: "Cuánto sumar",
      texto: "La cantidad se aplica a todos los clientes seleccionados.",
    },
    {
      ancla: "valor-tabla",
      titulo: "Revisar por cliente",
      texto:
        "Compara el valor actual con el nuevo. Puedes escribir otro valor para un cliente y volver al calculado con la flecha circular.",
    },
    {
      ancla: "valor-confirmar",
      titulo: "Revisar el cambio",
      texto:
        "Las mantenciones ya registradas conservan su valor. El nuevo rige desde la próxima.",
    },
    {
      ancla: "valor-pie",
      titulo: "Confirmar",
      texto:
        "“Continuar” muestra un resumen. Nada se modifica hasta que presionas “Sí, actualizar valores”.",
    },
  ],
  boleta: [
    {
      ancla: "boleta-texto",
      titulo: "Texto de la boleta",
      texto:
        "Es el resumen del mes, listo para enviar. Puedes corregirlo aquí antes de copiarlo.",
    },
    {
      ancla: "boleta-pie",
      titulo: "Copiar",
      texto:
        "“Copiar Texto” lo deja listo para pegarlo en un mensaje o correo al cliente.",
    },
  ],
  ingresoStock: [
    {
      ancla: "ingreso-lista",
      titulo: "Cantidad recibida",
      texto:
        "Escribe cuánto llegó de cada producto. Se suma al stock actual y el total aparece al lado. El basurero solo lo quita de esta lista.",
    },
    {
      ancla: "ingreso-agregar",
      titulo: "Agregar otro producto",
      texto: "Incluye productos que no venían en el aviso de stock bajo.",
    },
    {
      ancla: "ingreso-pie",
      titulo: "Guardar",
      texto:
        "“Aceptar” actualiza el inventario. Se habilita cuando ingresas al menos una cantidad.",
    },
  ],
  solicitudProductos: [
    {
      ancla: "solicitud-producto",
      titulo: "Producto a solicitar",
      texto: "Elige cuál de los productos con stock bajo necesitas pedir.",
    },
    {
      ancla: "solicitud-cantidad",
      titulo: "Cantidad",
      texto:
        "Al cambiarla se actualizan el mensaje y el total estimado. Si ya editaste el mensaje, se vuelve a escribir.",
    },
    {
      ancla: "solicitud-mensaje",
      titulo: "Mensaje",
      texto:
        "Cópialo y envíalo tú al proveedor: por ahora la aplicación no lo envía, y el botón “Enviar Solicitud” solo cierra esta ventana.",
    },
  ],
} satisfies Record<string, PasoTutorial[]>;
