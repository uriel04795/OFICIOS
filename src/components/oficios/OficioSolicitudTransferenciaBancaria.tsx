import { OficioFormData } from "../OficioForm";
import { oficioTemplates } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioSolicitudTransferenciaBancaria({ formData }: Props) {
    const template = oficioTemplates.find((t) => t.id === "solicitud_transferencia_bancaria")!;

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "9pt", padding: "1cm 1.5cm" }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-14 object-contain" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-14 object-contain mb-1" />
                    {/* Text block removed to match the clean style of the reference image while keeping logos */}
                </div>
            </div>

            {/* Título */}
            <div className="text-center font-bold text-[14pt] mb-1">
                SOLICITUD DE TRANSFERENCIA BANCARIA
            </div>

            {/* Date - Aligned Right as in image */}
            <div className="text-right text-[10pt] mb-1">
                Fecha de solicitud: <span className="underline decoration-1">{formData.fechaSolicitud || "01 de Diciembre del 2025"}</span>
            </div>

            {/* Main Table */}
            <table className="w-full text-[9pt] border-collapse border border-black mb-4">
                <tbody>
                    {/* Row: Intro Text */}
                    <tr>
                        <td className="border border-black p-1" colSpan={2}>
                            A través del presente me permito solicitar se efectúe la siguiente transferencia bancaria, toda vez que los bienes y/o servicios han sido recibidos a entera satisfacción:
                        </td>
                    </tr>

                    {/* Row: Data & Amount (Merged Headers) */}
                    <tr className="align-top">
                        <td className="border border-black p-1 relative">
                            {/* Header inside cell */}
                            <div className="font-bold text-center mb-1">
                                Datos de la transferencia:
                            </div>
                            {/* Content */}
                            <div>
                                Datos de la transferencia: <span className="underline decoration-1">{formData.datosTransferencia || "MARLEM FLORES MONTIEL"}</span>
                            </div>
                            <div>
                                Datos de la cuenta: <span className="underline decoration-1">{formData.datosCuenta || "BBVA"}</span>
                            </div>
                            <div>
                                Numero de cuenta: <span className="underline decoration-1">{formData.numeroCuenta || "1556551556"}</span>
                            </div>
                            <div>
                                Clabe interbancaria: <span className="underline decoration-1">{formData.clabe || "012542015565515568"}</span>
                            </div>
                            <div>
                                Correo electrónico: <span className="underline decoration-1">{formData.correoElectronico || "marlem.fm@cuautla.tecnm.mx"}</span>
                            </div>
                        </td>
                        <td className="border border-black p-1 text-center align-top" style={{ width: "33%" }}>
                            {/* Header inside cell */}
                            <div className="font-bold text-center mb-6">
                                Monto:
                            </div>
                            <div className="font-bold text-[14pt]">
                                {formData.monto || "$2639.81"}
                            </div>
                        </td>
                    </tr>

                    {/* Row: Justification (Merged Header) */}
                    <tr>
                        <td className="border border-black p-1 text-center" colSpan={2}>
                            <div className="font-bold text-center mb-1">
                                Justificación:
                            </div>
                            <div className="px-2 pb-1 leading-tight">
                                {formData.asunto || "Asistir al 24avo. Congreso Nacional de Mecatrónica en la Ciudad de Queretaro"}
                            </div>
                        </td>
                    </tr>

                    {/* Row: Applicant Section (Merged Header & Content) */}
                    <tr className="align-top">
                        <td className="border border-black p-1" style={{ height: "100px" }}>
                            <div className="font-bold text-center mb-1">
                                Información del solicitante:
                            </div>
                            <div className="mb-1">
                                Nombre: <span className="underline decoration-1">{formData.nombreSolicitante || "Omar Castillo Castulo"}</span>
                            </div>
                            <div className="mb-1">
                                Departamento: <span className="underline decoration-1">{formData.departamentoSolicitante || "JEFE DEL DEPTO. DE ELECTRICA Y ELECTRÓNICA"}</span>
                            </div>
                        </td>
                        <td className="border border-black p-1 text-center relative" style={{ height: "100px" }}>
                            <div className="font-bold text-center">
                                Firma y sello del depto. Solicitante:
                            </div>
                            {/* No content needed, just space */}
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Spacer */}
            <div className="h-4"></div>

            {/* Authorization Table (Merged Header & Content) */}
            <table className="w-full text-[9pt] border-collapse border border-black mb-4">
                <tbody>
                    <tr className="align-top">
                        <td className="border border-black p-2 text-center" style={{ width: "50%", height: "120px" }}>
                            <p className="font-bold mb-12">AUTORIZADO:</p>
                            <p className="font-bold">{formData.nombreAutorizado || "PEDRO AZUARA RODRÍGUEZ"}</p>
                            <p className="font-bold">{formData.cargoAutorizado || "DIRECTOR"}</p>
                        </td>
                        <td className="border border-black p-2 text-center" style={{ width: "50%", height: "120px" }}>
                            <p className="font-bold mb-12">ENTERADA:</p>
                            <p className="font-bold">{formData.nombreEnterada || "ANEL ALEJANDRA RODRIGUEZ OLMEDO"}</p>
                            <p className="font-bold">{formData.cargoEnterada || "SUBDIRECTORA DE SERVICIOS ADMINISTRATIVOS"}</p>
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Spacer */}
            <div className="h-4"></div>

            {/* Bottom Table: Exclusive Use */}
            <table className="w-full text-[9pt] border-collapse border border-black">
                <thead>
                    <tr>
                        <td className="border border-black p-1 text-left" colSpan={4}>
                            De uso exclusivo de las áreas que intervienen
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 font-bold text-center align-middle" rowSpan={2} style={{ width: "15%" }}>
                            No. De<br />transferencia
                        </td>
                        <td className="border border-black p-1 font-bold text-center align-middle" rowSpan={2} style={{ width: "15%" }}>
                            Fecha
                        </td>
                        <td className="border border-black p-1 font-bold text-center" colSpan={2}>
                            Datos de la transferencia bancaria:
                        </td>
                    </tr>
                    <tr>
                        <td className="border border-black p-1 font-bold text-center" colSpan={2}>
                            Firmas:
                        </td>
                    </tr>
                </thead>
                <tbody>
                    <tr className="h-16 align-bottom">
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1"></td>
                        <td className="border border-black p-1 text-center w-[35%]">
                            <div className="text-[7pt] underline decoration-1">{formData.firma1Nombre || "PEDRO AZUARA RODRIGUEZ"}</div>
                            <div className="text-[7pt]">{formData.firma1Cargo || "DIRECTOR"}</div>
                        </td>
                        <td className="border border-black p-1 text-center w-[35%]">
                            <div className="text-[7pt] underline decoration-1">{formData.firma2Nombre || "KARLA GUADALUPE HURTADO MORENO"}</div>
                            <div className="text-[7pt]">{formData.firma2Cargo || "JEFA DE RECURSOS FINANCIEROS"}</div>
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Footer Image */}
            <div className="absolute bottom-2 left-0 right-0 px-8">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
