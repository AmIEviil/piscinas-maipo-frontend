/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useMemo, useState } from "react";
import {
  useDeleteRevestimiento,
  usePropuestaRevestimiento,
  useRevestimiento,
  useRevestimientoById,
  useUploadPropuestaRevestimiento,
} from "../../hooks/RevestimientoHooks";
import type { IRevestimiento } from "../../service/revestimiento.interface";
import style from "../client/BodyClients/BodyClients.module.css";
import TableGeneric from "../ui/table/Table";
import Tooltip from "@mui/material/Tooltip";

// Icons
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddIcon from "@mui/icons-material/Add";
import { formatMoneyNumber } from "../../utils/formatTextUtils";
import { formatNoResultsText } from "../../utils/FiltersUtils";
import InputText from "../ui/InputText/InputText";
import debounce from "lodash.debounce";
import PopUp from "../ui/PopUp/PopUp";
import InfoRevestimientoDialog from "./InfoClient/InfoDialogRevestimiento";
import CreateRevestimientoDialog from "./CreateRevestimiento/CreateRevestimientoDialog";
import CustomSelect from "../ui/Select/Select";
import { tiposPiscinasMaterial } from "../../constant/constantBodyClient";
import DatePickers from "../ui/calendar/DatePicker";
import dayjs from "dayjs";
import TrashIcon from "../ui/Icons/TrashIcon";
import SeeMoreButton from "../common/SeeMore/SeeMoreButton";
import ModalPdfViewer from "../ui/modal/pdf/ModalPdfViewer";
import { useUploadedFilesByParentId } from "../../hooks/UploadedFilesHooks";
import type { IUploadedFile } from "../../service/UploadedFiles.interface";

const titlesTable = [
  { label: "Cliente", key: "cliente", showOrderBy: false },
  { label: "Fecha Creación", key: "fechaCreacion", showOrderBy: true },
  { label: "Tipo Revestimiento", key: "tipoRevestimiento", showOrderBy: true },
  { label: "Descripción", key: "descripcion", showOrderBy: true },
  { label: "Valor Total", key: "valorTotal", showOrderBy: true },
  { label: "Extras", key: "extras", showOrderBy: false },
  { label: "Acciones", key: "", showOrderBy: false },
];

interface FilterQuery {
  nombreCliente?: string;
  fechaCreacion?: string;
  tipoRevestimiento?: string;
  estado?: string;
}

const BodyRevestimiento = () => {
  const revestimientoMutation = useRevestimiento();
  const revestimientoByIdMutation = useRevestimientoById();
  const uploadedFilesByParentId = useUploadedFilesByParentId();
  const uploadPropuestaRevestimientoMutation =
    useUploadPropuestaRevestimiento();
  const deleteRevestimientoMutation = useDeleteRevestimiento();
  const genPropuestaRevestimientoMutation = usePropuestaRevestimiento();

  const [showModalPdf, setShowModalPdf] = useState(false);
  const [pdfData, setPdfData] = useState<{
    id?: number;
    title: string;
    url: string;
    revisado?: boolean;
  }>({ title: "", url: "" });
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [revestimientos, setRevestimientos] = useState<IRevestimiento[]>([]);
  const [filesPropuesta, setFilesPropuesta] = useState<IUploadedFile[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [filterQuery, setFilterQuery] = useState<FilterQuery>({});
  const [selectedRevestimiento, setSelectedRevestimiento] =
    useState<IRevestimiento | null>(null);
  const [revestimientoDetails, setRevestimientoDetails] =
    useState<IRevestimiento | null>(null);

  const [openDialog, setOpenDialog] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openPopUp, setOpenPopUp] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);

  const [nombreFilter, setNombreFilter] = useState<string>("");
  const [fechaCreacionFilter, setFechaCreacionFilter] = useState<string>("");
  const [tipoRevestimientoFilter, setTipoRevestimientoFilter] =
    useState<string>("");
  const [estadoFilter, setEstadoFilter] = useState<string>("");

  const handleClosePopUp = () => {
    setOpenPopUp(false);
  };

  const handleOpenDialog = async (revestimiento: IRevestimiento) => {
    setSelectedRevestimiento(revestimiento);
    handleSeeDetailsRevestimiento(revestimiento);
    setOpenDialog(true);
  };

  const handleOpenCreateDialog = () => {
    setIsEditMode(false);
    setOpenCreateDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setOpenCreateDialog(false);
    setIsEditMode(false);
  };

  const fetchRevestimientos = async () => {
    setIsLoading(true);
    const handler = setTimeout(async () => {
      try {
        const revestimientos = await revestimientoMutation.mutateAsync();
        setRevestimientos(revestimientos);
      } catch (error) {
        console.error("Error fetching revestimientos:", error);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(handler);
  };

  useEffect(() => {
    fetchRevestimientos();
  }, [filterQuery]);

  const handleFilterName = useMemo(
    () =>
      debounce((value: string) => {
        setFilterQuery((prev) => {
          if (value.length >= 3) {
            return { ...prev, nombre: value };
          } else if (value.length === 0) {
            const updated = { ...prev };
            delete updated.nombreCliente;
            return updated;
          }
          return prev ?? {};
        });
      }, 500),
    [],
  );

  const handleSeeDetailsRevestimiento = async (
    revestimiento: IRevestimiento,
  ) => {
    try {
      if (!revestimiento.id) return;
      const revestimientoDetails = await revestimientoByIdMutation.mutateAsync(
        revestimiento.id,
      );
      setSelectedRevestimiento(revestimiento);
      setRevestimientoDetails(revestimientoDetails);
      setOpenDialog(true);
      handlePropuestasRevestimiento();
    } catch (error) {
      console.error("Error cargando mantenciones:", error);
    }
  };

  const handlePropuestasRevestimiento = async () => {
    try {
      if (!selectedRevestimiento?.id) return;
      const uploadedFiles = await uploadedFilesByParentId.mutateAsync(
        selectedRevestimiento.id,
      );
      setFilesPropuesta(uploadedFiles);
    } catch (error) {
      console.error("Error generating PDF proposal:", error);
    }
  };

  const handleClearFilter = () => {
    setFilterQuery({});
    setNombreFilter("");
    setFechaCreacionFilter("");
    setTipoRevestimientoFilter("");
    setEstadoFilter("");
  };

  const handleEditRevestimiento = (revestimiento: IRevestimiento) => {
    setSelectedRevestimiento(revestimiento);
    setIsEditMode(true);
    setOpenCreateDialog(true);
  };

  const handleDeleteRevestimiento = async (id: string) => {
    try {
      await deleteRevestimientoMutation.mutateAsync(id);
      fetchRevestimientos();
      setOpenPopUp(false);
    } catch (error) {
      console.error("Error eliminando al revestimiento:", id, error);
    }
  };

  const handleTextNoResults = () => {
    if (
      filterQuery.nombreCliente ||
      filterQuery.fechaCreacion ||
      filterQuery.tipoRevestimiento ||
      filterQuery.estado
    ) {
      return formatNoResultsText(
        "revestimiento",
        filterQuery.nombreCliente ||
          filterQuery.fechaCreacion ||
          filterQuery.tipoRevestimiento ||
          filterQuery.estado ||
          "",
      );
    }
  };

  const handleOpenDeletePopUp = (revestimiento: IRevestimiento) => {
    setSelectedRevestimiento(revestimiento);
    setOpenPopUp(true);
  };

  const hasFilters =
    filterQuery.nombreCliente ||
    filterQuery.fechaCreacion ||
    filterQuery.tipoRevestimiento ||
    filterQuery.estado;

  const handleGeneratePropuesta = async () => {
    try {
      const pdfBlob = await genPropuestaRevestimientoMutation.mutateAsync(
        selectedRevestimiento?.id || "",
      );
      // Crear una URL para el blob y abrir en una nueva pestaña
      const url = URL.createObjectURL(pdfBlob);
      setPdfData({
        title: `Propuesta_Revestimiento_${selectedRevestimiento?.id || ""}.pdf`,
        url,
      });
      setPdfBlob(pdfBlob);
      setShowModalPdf(true);
    } catch (error) {
      console.error("Error generating PDF proposal:", error);
    }
  };

  const handleApprove = async () => {
    if (!pdfBlob) return;

    const file = new File(
      [pdfBlob],
      `propuesta-revestimiento-${
        selectedRevestimiento?.client.nombre || ""
      }.pdf`,
      { type: "application/pdf" },
    );

    try {
      await uploadPropuestaRevestimientoMutation.mutateAsync({
        parentId: selectedRevestimiento?.id || "",
        file,
      });
    } catch (error) {
      console.error("Error uploading PDF proposal:", error);
    }

    setShowModalPdf(false);
  };

  return (
    <div data-tour="revestimientos">
      <div className={style.filtersContainer}>
        <div className={style.filters}>
          <InputText
            title="Buscar por Cliente"
            placeholder="Nombre"
            onChange={(value: string) => {
              setNombreFilter(value);
              handleFilterName(value);
            }}
            value={nombreFilter}
          />
        </div>
        <div className={style.filters}>
          <CustomSelect
            label="Tipo de Revestimiento"
            options={tiposPiscinasMaterial}
            onChange={() => setTipoRevestimientoFilter}
            value={tipoRevestimientoFilter}
          />
        </div>
        <div className={style.filters}>
          <DatePickers
            value={fechaCreacionFilter ? dayjs(fechaCreacionFilter) : undefined}
            onChange={() => setFechaCreacionFilter}
          />
        </div>
        <div className={style.filters}>
          <CustomSelect
            label="Estado"
            options={tiposPiscinasMaterial}
            onChange={() => setEstadoFilter}
            value={estadoFilter}
          />
        </div>
        <div className={style.actionsFilters} data-tour="filtros-acciones">
          {hasFilters && (
            <Tooltip title="Limpiar Filtros" arrow leaveDelay={0}>
              <button
                onClick={handleClearFilter}
                className={style.actionButton}
              >
                <TrashIcon />
              </button>
            </Tooltip>
          )}
          <Tooltip title="Crear nuevo Revestimiento" arrow leaveDelay={0}>
            <button onClick={handleOpenCreateDialog}>
              <AddIcon />
            </button>
          </Tooltip>
        </div>
      </div>
      <div className={style.tableContainer}>
        <TableGeneric
          titles={titlesTable}
          data={revestimientos}
          loading={isLoading}
          textNotFound={handleTextNoResults()}
          renderRow={(revestimiento) => {
            return (
              <tr key={revestimiento.id}>
                <td>{revestimiento.client.nombre}</td>
                <td>{revestimiento.fechaPropuesta}</td>
                <td>{revestimiento.tipoRevestimiento}</td>
                <td>{revestimiento.detalles}</td>
                <td>{formatMoneyNumber(revestimiento.valorTotal)}</td>
                <td>
                  {revestimiento.extras?.length
                    ? revestimiento.extras.map((extra) => (
                        <div
                          className="flex justify-between gap-2 border rounded-md py-2.5 px-2.5 items-center"
                          key={extra.id}
                        >
                          {extra.nombre}
                          <SeeMoreButton
                            labelTooltip="Ver detalles del extra"
                            customClassName="-mr-2"
                            customContent={
                              <div className="flex flex-col gap-2">
                                <span>{extra.detalle}</span>
                                <span>
                                  Valor: {formatMoneyNumber(extra.valor)}
                                </span>
                              </div>
                            }
                          />
                        </div>
                      ))
                    : "N/A"}
                </td>
                <td className="flex flex-row flex-wrap gap-2 items-center justify-center">
                  <Tooltip title="Ver detalles Cliente" arrow leaveDelay={0}>
                    <button
                      className="actions"
                      onClick={() => handleOpenDialog(revestimiento)}
                    >
                      <VisibilityIcon />
                    </button>
                  </Tooltip>
                  <Tooltip title="Editar Revestimiento" arrow leaveDelay={0}>
                    <button
                      onClick={() => handleEditRevestimiento(revestimiento)}
                    >
                      <EditIcon />
                    </button>
                  </Tooltip>
                  <Tooltip title="Eliminar Revestimiento" arrow leaveDelay={0}>
                    <button
                      onClick={() =>
                        revestimiento.id !== undefined &&
                        handleOpenDeletePopUp(revestimiento)
                      }
                    >
                      <TrashIcon className={style.iconAction} />
                    </button>
                  </Tooltip>
                </td>
              </tr>
            );
          }}
        />
      </div>
      <InfoRevestimientoDialog
        open={openDialog}
        onClose={handleCloseDialog}
        revestimientoInfo={revestimientoDetails ?? undefined}
        filesPropuesta={filesPropuesta}
        handleGeneratePropuesta={handleGeneratePropuesta}
      />
      <CreateRevestimientoDialog
        open={openCreateDialog}
        onClose={handleCloseDialog}
        isEditMode={isEditMode}
        revestimientoInfo={selectedRevestimiento ?? undefined}
        onSaved={fetchRevestimientos}
      />
      <ModalPdfViewer
        visible={showModalPdf}
        pdfData={pdfData}
        onClose={() => setShowModalPdf(false)}
        onApprove={handleApprove}
      />
      <PopUp
        open={openPopUp}
        onClose={handleClosePopUp}
        onConfirm={() => {
          handleDeleteRevestimiento(selectedRevestimiento?.id ?? "");
        }}
        title="Confirmar eliminación"
        confirmText="Eliminar"
      >
        <div className="flex flex-col gap-4 text-center">
          <p>¿Estás seguro de que deseas eliminar este revestimiento?</p>
          <p className="font-bold">
            {" "}
            Revestimiento de {selectedRevestimiento?.client.nombre}
          </p>
          <p>Esta acción no se puede deshacer.</p>
        </div>
      </PopUp>
    </div>
  );
};

export default BodyRevestimiento;
