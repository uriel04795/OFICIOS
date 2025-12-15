import { OficioFormData } from "../OficioForm";
import { oficioTemplates, firmaData, institucionData } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioAsignacionSinodales({ formData }: Props) {
    // Template data serves as fallback
    const template = oficioTemplates.find((t) => t.id === "asignacion_sinodales");

    // Helper for bold text (layout/disposition preserved, highlight removed)
    const Highlight = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
        <span className={`font-bold ${className}`}>{children}</span>
    );

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative flex flex-col overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "10pt", padding: "15mm 20mm" }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-[15mm] object-contain" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-[18mm] object-contain mb-1" />
                    <div className="text-right text-[7pt] leading-tight">
                        <p className="font-bold">{institucionData.nombre}</p>
                        <p>{institucionData.subdireccion}</p>
                        <p>{institucionData.departamento}</p>
                    </div>
                </div>
            </div>

            {/* Date and Oficio Info */}
            <div className="text-right text-[9pt] mb-6">
                <p className="mb-0.5">
                    H.H. Cuautla, Mor., a <span className="font-bold bg-black text-white px-1">{formData.fecha || "11/SEPTIEMBRE/2025"}</span>
                </p>
                <p className="mb-0.5">
                    No. de Oficio: <Highlight>ITC-SA-DEE/{formData.numeroOficio || "337/2025"}</Highlight>
                </p>
                <p className="font-bold">
                    Asunto: Asignación de Sinodales
                </p>
            </div>

            {/* Recipient */}
            <div className="mb-6 text-[10pt] font-bold uppercase leading-snug">
                <div>{formData.destinatarioNombre || "OMAR OSWALDO TORRES FERNANDEZ"}</div>
                <div>{formData.destinatarioCargo || "JEFE DE DIVISIÓN DE ESTUDIOS PROFESIONALES"}</div>
                <div>PRESENTE:</div>
            </div>

            {/* Body */}
            <div className="text-justify leading-snug mb-6 text-[10pt]">
                <p className="indent-8">
                    Por este medio informo a Usted la asignación de sinodales para el Acto de Recepción Profesional por la
                    opción “<Highlight>{formData.opcionTitulacion || "TITULACIÓN INTEGRAL"}</Highlight>” del (a) <Highlight>{formData.nombreEstudiante || "C. ADILENE VANESSA MONTENEGRO SALAZAR"}</Highlight> con
                    número de control <Highlight>{formData.numeroControl || "17680075"}</Highlight> egresada de la carrera de <Highlight>{formData.carrera || "INGENIERÍA ELECTRÓNICA"}</Highlight>, que se llevará a cabo el día <Highlight>{formData.fechaEvento || "MARTES 23 DE SEPTIEMBRE DEL 2025"}</Highlight> a
                    las <Highlight>{formData.horaEvento || "09:00 A 09:40 hrs"}</Highlight>. en la sala de Titulación en el Edificio “G”,
                    de acuerdo a la siguiente asignación:
                </p>
            </div>

            {/* Sinodales List */}
            <div className="mb-6 text-[9pt]">
                {[
                    { role: "Presidente", name: formData.presidenteNombre, title: formData.presidenteTitulo, cedula: formData.presidenteCedula, defaultName: "Omar Domínguez Velásquez", defaultTitle: "Ingeniero en Electrónica", defaultCedula: "1545009" },
                    { role: "Secretario", name: formData.secretarioNombre, title: formData.secretarioTitulo, cedula: formData.secretarioCedula, defaultName: "Guillermina Sánchez Marino", defaultTitle: "Ingeniera en Comunicaciones y Electrónica", defaultCedula: "3706864" },
                    { role: "Vocal", name: formData.vocalNombre, title: formData.vocalTitulo, cedula: formData.vocalCedula, defaultName: "Omar Castillo Castulo", defaultTitle: "Ingeniero en Comunicaciones y Electrónica", defaultCedula: "3195085" },
                    { role: "Suplente", name: formData.suplenteNombre, title: formData.suplenteTitulo, cedula: formData.suplenteCedula, defaultName: "Carlos Manuel Romano Acevedo", defaultTitle: "Maestro en Ciencias en Ingeniería de Sistemas", defaultCedula: "5047068" },
                ].map((item, idx) => (
                    <div key={idx} className="mb-2">
                        <strong className="block text-black">{item.role}:</strong>
                        <div className="grid grid-cols-[80px_1fr] gap-x-2 leading-tight">
                            <span>Nombre:</span> <span>{item.name || item.defaultName}</span>
                            <span>Título:</span> <span>{item.title || item.defaultTitle}</span>
                            <span>No. Cédula:</span> <span>{item.cedula || item.defaultCedula}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mb-6 text-[9pt]">
                <p>Sin más por el momento, me es grato quedar a sus órdenes.</p>
            </div>

            {/* Signature */}
            <div className="mt-auto mb-20 text-[9pt]">
                <div className="mb-4">
                    <p className="font-bold tracking-widest mb-1">A T E N T A M E N T E</p>
                    <p className="italic font-bold text-[7pt]">Excelencia en Educación Tecnológica®</p>
                    <p className="italic font-bold text-[7pt]">En su ideal de servicio, reside la grandeza del hombre®</p>
                </div>

                <div className="font-bold uppercase">
                    <p>{formData.firmanteNombre || "OMAR CASTILLO CASTULO"}</p>
                    <p>{formData.firmanteCargo || "JEFE DEL DEPARTAMENTO DE SISTEMAS Y COMPUTACIÓN"}</p>
                </div>
                <div className="mt-6 text-[7pt] font-normal normal-case">
                    <p>C.p.p. Archivo</p>
                    <p>OCC/vagt*</p>
                </div>
            </div>



            {/* Footer Image */}
            <div className="absolute bottom-4 left-[20mm] right-[20mm]">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
