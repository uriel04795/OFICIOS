import { OficioType } from "@/data/oficioTemplates";
import { OficioFormData } from "./OficioForm";
import { OficioCreditosComplementarios } from "./oficios/OficioCreditosComplementarios";
import { OficioJustificante } from "./oficios/OficioJustificante";
import { OficioComisionTitulacion } from "./oficios/OficioComisionTitulacion";
import { OficioAsignacionSinodales } from "./oficios/OficioAsignacionSinodales";
import { OficioCambioProyectoResidencias } from "./oficios/OficioCambioProyectoResidencias";
import { OficioSolicitudTransporte } from "./oficios/OficioSolicitudTransporte";
import { OficioCartaAceptacionSS } from "./oficios/OficioCartaAceptacionSS";
import { OficioCartaLiberacionSS } from "./oficios/OficioCartaLiberacionSS";
import { OficioSolicitudTransferenciaBancaria } from "./oficios/OficioSolicitudTransferenciaBancaria";
import { OficioLiberacionProyectoTitulacion } from "./oficios/OficioLiberacionProyectoTitulacion";
import { OficioLiberacionActividadesPSP } from "./oficios/OficioLiberacionActividadesPSP";

interface OficioPreviewProps {
  oficioType: OficioType;
  formData: OficioFormData;
}

export function OficioPreview({ oficioType, formData }: OficioPreviewProps) {
  const renderOficio = () => {
    switch (oficioType) {
      case "creditos_complementarios":
        return <OficioCreditosComplementarios formData={formData} />;
      case "justificantes":
        return <OficioJustificante formData={formData} />;
      case "comision_titulacion":
        return <OficioComisionTitulacion formData={formData} />;
      case "asignacion_sinodales":
        return <OficioAsignacionSinodales formData={formData} />;
      case "cambio_proyecto_residencias":
        return <OficioCambioProyectoResidencias formData={formData} />;
      case "solicitud_transporte":
        return <OficioSolicitudTransporte formData={formData} />;
      case "carta_aceptacion_ss":
        return <OficioCartaAceptacionSS formData={formData} />;
      case "carta_liberacion_ss":
        return <OficioCartaLiberacionSS formData={formData} />;
      case "solicitud_transferencia_bancaria":
        return <OficioSolicitudTransferenciaBancaria formData={formData} />;
      case "liberacion_proyecto_titulacion":
        return <OficioLiberacionProyectoTitulacion formData={formData} />;
      case "liberacion_actividades_psp":
        return <OficioLiberacionActividadesPSP formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex justify-center">
      {renderOficio()}
    </div>
  );
}
