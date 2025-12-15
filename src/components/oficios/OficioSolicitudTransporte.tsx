import { OficioFormData } from "../OficioForm";
import { oficioTemplates, firmaData, institucionData } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioSolicitudTransporte({ formData }: Props) {
    // Template data serves as fallback
    const template = oficioTemplates.find((t) => t.id === "solicitud_transporte")!;

    // Helper for green highlight to match the image
    const Highlight = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
        <span className={`font-bold px-0.5 ${className}`}>{children}</span>
    );

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative flex flex-col overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "10pt", padding: "15mm 20mm" }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-2">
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
            <div className="text-right text-[9pt] mb-8">
                <p className="mb-0.5">
                    H.H. Cuautla, Mor., a <span className="bg-black text-white px-1 font-bold">{formData.fecha || "20/OCTUBRE/2025"}</span>
                </p>
                <p className="mb-0.5">
                    No. de Oficio: ITC-SA-DEE/<span className="">{formData.numeroOficio || "521"}</span> ||/{formData.anio || "2025"}
                </p>
            </div>

            {/* Recipient */}
            <div className="mb-6 text-[10pt] uppercase font-bold leading-snug">
                <div><Highlight>{formData.destinatarioNombre || "BRAULIO GONZÁLEZ ROMÁN"}</Highlight></div>
                <div><Highlight>{formData.destinatarioCargo || "JEFE DE RECURSOS MATERIALES Y SERVICIOS"}</Highlight></div>
                <div>P R E S E N T E</div>
            </div>

            {/* Body */}
            <div className="text-justify leading-relaxed mb-6 text-[10pt]">
                <p className="mb-4">
                    A través de la presente me permito solicitar a usted la unidad de transporte <Highlight>{formData.vehiculoTipo || "SPRINTER"}</Highlight> con placas <Highlight>{formData.placas || "NV5923A"}</Highlight> y marca <Highlight>{formData.vehiculoMarca || "MERCEDES"}</Highlight>.
                </p>

                <p className="mb-4">
                    Comprometiéndome a tratar con responsabilidad y cuidado dicha unidad de transporte y haciéndome responsable del mismo, así como de cualquier daño o desperfecto durante mi uso.
                </p>

                <p className="mb-4">
                    La unidad de transporte realizará la siguiente actividad oficial: <Highlight className="uppercase">{formData.actividad || "ASISTIR A VISITA A LA EMPRESA KEPLER. Y AL 24 AVO. CONGRESO DE MECATRÓNICA CON 18 ESTUDIANTES DE LA CARRERA DE INGENIERÍA MECATRÓNICA Y SISTEMAS CON 5 DOCENTES. LOS DÍAS 22 Y 23 DE OCTUBRE. EN QUERÉTARO."}</Highlight>
                </p>

                <p className="mb-4">
                    Con el siguiente itinerario: <Highlight>{formData.itinerario || "hora de salida; 05:00 a.m. y la hora de regreso el día 23 de octubre será a las 11:00 p.m."}</Highlight>
                    <br />
                    de igual manera me responsabilizo de reportar en la caseta de vigilancia en turno el kilometraje de salida y de retorno, así como entregar el vehículo con al menos la misma cantidad de combustible con el que lo recibí en recorridos superiores a 5 km.
                </p>

                <p>
                    Sin más por el momento, quedo de usted.
                </p>
            </div>

            {/* Signature */}
            <div className="mt-8 text-[10pt] font-bold">
                <p className="tracking-widest mb-0.5">A T E N T A M E N T E</p>
                <p className="italic text-[7pt]">Excelencia en Educación Tecnológica®</p>
                <p className="italic text-[7pt] mb-8">En su ideal de Servicio Reside la Grandeza del Hombre®</p>

                <div className="uppercase">
                    <Highlight>{formData.firmanteNombre || "OMAR CASTILLO CASTULO"}</Highlight>
                    <p>{formData.firmanteCargo || "JEFE DEL DEPARTAMENTO DE ELECTRICA Y ELECTRÓNICA"}</p>
                </div>
            </div>

            {/* Copy References */}
            <div className="text-[7pt] mt-8 mb-2">
                <p>ccp. Archivo</p>
                <p>OCC/vagt*</p>
            </div>

            {/* Footer Image */}
            <div className="absolute bottom-4 left-[20mm] right-[20mm]">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
