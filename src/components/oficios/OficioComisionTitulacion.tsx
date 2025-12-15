import { OficioFormData } from "../OficioForm";
import { oficioTemplates, firmaData, institucionData } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioComisionTitulacion({ formData }: Props) {
    // Helper for bold text (originally green highlight)
    const GreenHighlight = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
        <span className={`font-bold ${className}`}>{children}</span>
    );

    // Helper for black highlight (date)
    const BlackHighlight = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
        <span className={`bg-black text-white font-bold px-1 ${className}`}>{children}</span>
    );

    return (
        <div className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative flex flex-col overflow-hidden leading-none" style={{ fontFamily: "Arial, sans-serif", padding: "15mm 20mm" }}>

            {/* Header */}
            <div className="flex items-start justify-between mb-8">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-[18mm] object-contain mt-2" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-[20mm] object-contain mb-2" />
                    <div className="text-right text-[7pt] leading-tight text-gray-800">
                        <p className="font-bold">{institucionData.nombre}</p>
                        <p>{institucionData.subdireccion}</p>
                        <p>{institucionData.departamento}</p>
                    </div>
                </div>
            </div>

            {/* Date and Oficio Info */}
            <div className="text-right text-[10pt] mb-12 space-y-1">
                <p>
                    H.H. Cuautla, Mor., <BlackHighlight>{formData.fecha || "19/SEPTIEMBRE/2025"}</BlackHighlight>
                </p>
                <p>
                    OFICIO No. <GreenHighlight>{formData.numeroOficio || "ITC-SA-DEE/351 /2025"}</GreenHighlight>
                </p>
                <p className="font-bold mt-4">
                    Asunto: El que se indica
                </p>
            </div>

            {/* Destinatario */}
            <div className="mb-8 text-[10pt] font-bold uppercase leading-snug">
                <div><GreenHighlight>{formData.destinatarioNombre || "OMAR DOMÍNGUEZ VELÁSQUEZ"}</GreenHighlight></div>
                <div className="mt-1"><GreenHighlight>{formData.destinatarioCargo || "DOCENTE DEL ÁREA DE ELÉCTRICA Y ELECTRÓNICA"}</GreenHighlight></div>
                <div className="mt-1">PRESENTE:</div>
            </div>

            {/* Cuerpo */}
            <div className="text-justify leading-normal mb-8 text-[10pt]">
                <p className="indent-12">
                    Por este conducto le informo que ha sido comisionada para participar como sinodal (<GreenHighlight>{formData.rol || "Presidente"}</GreenHighlight>)
                    en la <GreenHighlight>{formData.tipoActo || "Presentación de Informe Técnico y en el Acto de Recepción Profesional de Titulación por la OPCIÓN “TITULACIÓN INTEGRAL”"}</GreenHighlight> del estudiante <GreenHighlight>{formData.nombreEstudiante || "C. ADILENE VANESSA MONTENEGRO SALAZAR"}</GreenHighlight> <span className="font-bold">pasante</span> de la carrera de <GreenHighlight>{formData.carrera || "Ingeniería Electrónica"}</GreenHighlight>, por otra parte, le notifico que dicho evento tendrá
                    verificativo <GreenHighlight>{formData.fechaHoraEvento || "MARTES 23 DE SEPTIEMBRE DEL 2025 A LAS 09:00 HORAS"}</GreenHighlight> en el lugar que ocupa la <GreenHighlight>{formData.lugar || "Sala de titulación del edificio “G”"}</GreenHighlight>.
                </p>
                <p className="mt-6 indent-12">
                    Por la relevancia del evento le solicito ser puntual a la fecha del acto y vestir con saco.
                </p>
                <p className="mt-6 indent-12">
                    Agradeciendo de antemano su colaboración en el logro de los objetivos de nuestra Institución,
                    aprovecho la oportunidad para saludarle cordialmente.
                </p>
            </div>

            {/* Firma */}
            <div className="mt-12 text-[9pt]">
                <div className="mb-10">
                    <p className="font-bold tracking-[0.2em] mb-1">A T E N T A M E N T E</p>
                    <p className="italic font-bold text-[7pt]">Excelencia en Educación Tecnológica®</p>
                    <p className="italic font-bold text-[7pt]">En su ideal de servicio, reside la grandeza del hombre®</p>
                </div>

                <div className="font-bold uppercase leading-tight">
                    <p>{formData.firmanteNombre || "OMAR CASTILLO CÁSTULO"}</p>
                    <p>{formData.firmanteCargo || "JEFE DEL DEPTO. DE ELÉCTRICA Y ELECTRÓNICA"}</p>
                </div>
            </div>

            {/* Referencias */}
            <div className="mt-10 text-[7pt] leading-tight">
                <p>c.p.p. Archivo</p>
                <p>OCC/vagt*</p>
            </div>

            {/* Footer Image */}
            <div className="absolute bottom-6 left-[15mm] right-[15mm]">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
