import { OficioFormData } from "../OficioForm";
import { oficioTemplates } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioLiberacionProyectoTitulacion({ formData }: Props) {
    const template = oficioTemplates.find((t) => t.id === "liberacion_proyecto_titulacion")!;

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "10pt", padding: "1.5cm 2cm" }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-14 object-contain" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-14 object-contain mb-1" />
                    <div className="text-right text-[7pt] leading-tight">
                        <p className="font-bold">Instituto Tecnológico de Cuautla</p>
                        <p>SUBDIRECCIÓN ACADÉMICA</p>
                        <p>Departamento de Eléctrica y Electrónica</p>
                    </div>
                </div>
            </div>

            {/* Título */}
            <div className="text-center font-bold text-[11pt] mb-2">
                Formato de liberación del proyecto para la titulación integral
            </div>

            {/* Fecha y Oficio */}
            <div className="text-right text-[10pt] mb-3">
                <p>Cuautla, Morelos. <span className="font-bold">{formData.fecha || "25 de NOVIEMBRE 2025"}</span></p>
                <p>Oficio NO. <span className="font-bold">{formData.numeroOficio || "ITC-SA/DEE/536/2025"}</span>.</p>
            </div>

            {/* Asunto */}
            <div className="text-right font-bold text-[10pt] mb-4">
                <p>ASUNTO: <span className="underline">Liberación de Proyecto para Titulación Integral.</span></p>
            </div>

            {/* Destinatario */}
            <div className="mb-4 text-[10pt] font-bold leading-tight">
                <p>{formData.destinatarioNombre || "MTRO. OMAR OSWALDO TORRES FERNANDEZ"}</p>
                <p>{formData.destinatarioCargo || "JEFE DE LA DIVISIÓN DE ESTUDIOS PROFESIONALES"}</p>
                <p>PRESENTE</p>
            </div>

            {/* Texto introductorio */}
            <p className="text-[10pt] mb-2">
                Por este medio le informo que ha sido liberado el siguiente proyecto para la Titulación Integral:
            </p>

            {/* Tabla de datos del proyecto */}
            <table className="w-full text-[10pt] mb-3" style={{ borderCollapse: "collapse" }}>
                <tbody>
                    <tr>
                        <td className="border border-black p-1 pl-2" style={{ width: "30%" }}>
                            a) Nombre del egresado:
                        </td>
                        <td className="border border-black p-1 pl-2 font-bold">
                            {formData.nombreEgresado || "MARISOL AVILA NAVARRA"}
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 pl-2">
                            b) Carrera:
                        </td>
                        <td className="border border-black p-1 pl-2 font-bold">
                            {formData.carrera || "INGENIERÍA MECATRÓNICA"}
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 pl-2">
                            c) No. de control:
                        </td>
                        <td className="border border-black p-1 pl-2 font-bold">
                            {formData.numeroControl || "14680444"}
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 pl-2">
                            d) Nombre del proyecto:
                        </td>
                        <td className="border border-black p-1 pl-2 font-bold">
                            {formData.nombreProyecto || "APLICACIÓN DE OBSERVADORES PARA ESTIMACIÓN DE ESTADOS DEL SISTEMA MUSCULAR"}
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 pl-2">
                            e) Producto:
                        </td>
                        <td className="border border-black p-1 pl-2 font-bold">
                            {formData.producto || "INFORME TÉCNICO DE RESIDENCIA PROFESIONAL"}
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Texto de agradecimiento */}
            <p className="text-[10pt] mb-4">
                Agradezco de antemano su valioso apoyo en esta importante actividad para la formación profesional de nuestros egresados.
            </p>

            {/* Firma principal */}
            <div className="mb-4">
                <p className="font-bold text-[10pt] mb-1">A T E N T A M E N T E</p>
                <p className="italic text-[9pt]">Excelencia en Educación Tecnológica.</p>
            </div>

            <div className="mb-6">
                <p className="font-bold text-[10pt] mt-12">{formData.firmanteNombre || "ING. OMAR CASTILLO CASTULO"}</p>
                <p className="font-bold text-[10pt]">{formData.firmanteCargo || "JEFE DEL DEPARTAMENTO DE ELÉCTRICA Y ELECTRÓNICA"}</p>
            </div>

            {/* Tabla de revisores */}
            <table className="w-full text-[9pt]" style={{ borderCollapse: "collapse" }}>
                <tbody>
                    <tr>
                        <td className="border border-black p-2 text-center align-bottom font-bold" style={{ width: "33%", height: "100px" }}>
                            {formData.revisor1 || "DR. OSCAR JIMÉNEZ ESTÉVEZ"}
                            <br />
                            <span className="text-[8pt]">Nombre y Firma del Asesor</span>
                        </td>
                        <td className="border border-black p-2 text-center align-bottom font-bold" style={{ width: "33%", height: "100px" }}>
                            {formData.revisor2 || "ING. MOISES ROMÁN SISDENS"}
                            <br />
                            <span className="text-[8pt]">Nombre y Firma del Revisor</span>
                        </td>
                        <td className="border border-black p-2 text-center align-bottom font-bold" style={{ width: "34%", height: "100px" }}>
                            {formData.revisor3 || "M.C. JULIO PÉREZ MACHORRO"}
                            <br />
                            <span className="text-[8pt]">Nombre y Firma del Revisor</span>
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Referencias */}
            <div className="mt-3 text-[9pt]">
                <p>c.p. Egresado</p>
                <p>OCC/vagt*</p>
            </div>

            {/* Footer */}
            <div className="absolute bottom-2 left-0 right-0 px-8">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
