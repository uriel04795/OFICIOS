import { OficioFormData } from "../OficioForm";
import { oficioTemplates } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioCartaAceptacionSS({ formData }: Props) {
    const template = oficioTemplates.find((t) => t.id === "carta_aceptacion_ss")!;

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "11pt", padding: "1.5cm 2cm" }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-16 object-contain" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-16 object-contain mb-1" />
                    <div className="text-right text-[8pt] leading-tight">
                        <p className="font-bold">Instituto Tecnológico de Cuautla</p>
                        <p>Subdirección Académica</p>
                        <p>Departamento de Eléctrica y Electrónica</p>
                    </div>
                </div>
            </div>

            {/* Fecha y Oficio */}
            <div className="text-right text-[10.5pt] mb-5">
                <p>H.H. Cuautla, Mor., a <span className="font-bold">{formData.fecha || "03/Septiembre/2025"}</span></p>
                <p>No. de Oficio: <span className="font-bold">{formData.numeroOficio || "ITC-SA-DEE/335/2025"}</span></p>
            </div>

            {/* Asunto */}
            <div className="text-right font-bold text-[10.5pt] mb-6">
                <p>ASUNTO: CARTA DE ACEPTACIÓN</p>
                <p className="ml-16">DE SERVICIO SOCIAL</p>
            </div>

            {/* Destinatario */}
            <div className="mb-6 text-[11pt] font-bold leading-tight">
                <p>{formData.destinatarioNombre || "ROBERTO ABRAHAM CARRILLO GALLARDO"}</p>
                <p>{formData.destinatarioCargo || "JEFE DEL DEPARTAMENTO DE GESTIÓN TECNOLÓGICA Y VINCULACIÓN"}</p>
                <p>PRESENTE</p>
            </div>

            {/* Cuerpo */}
            <div className="text-justify text-[11pt] leading-relaxed">
                <p className="mb-4">
                    Por este medio, me permito informar que no existe inconveniente en que el C.{" "}
                    <span className="font-bold">{formData.nombreEstudiante || "CORDERO ZAYAS ERIK ADRIÁN"}</span>,{" "}
                    estudiante de este instituto de la carrera{" "}
                    <span className="font-bold">{formData.carrera || "INGENIERÍA EN MECATRÓNICA"}</span>{" "}
                    con Número de Control{" "}
                    <span className="font-bold">{formData.numeroControl || "20680417"}</span>, realice el Servicio Social en este{" "}
                    <span className="font-bold">{formData.departamento || "DEPARTAMENTO DE ELÉCTRICA Y ELECTRÓNICA"}</span>, participando en el programa{" "}
                    "<span className="font-bold">{formData.puestoAdministrativo || "APOYO ADMINISTRATIVO EN EL DEPARTAMENTO DE ELÉCTRICA Y ELECTRÓNICA"}</span>". En el período de{" "}
                    <span className="font-bold">{formData.periodoInicio || "02 DE JULIO DEL 2025"} AL {formData.periodoFin || "02 DE ENERO DEL 2026"}</span>, con un total de{" "}
                    <span className="font-bold">{formData.totalHoras || "500 horas"}</span>.
                </p>

                <p className="mb-8">
                    Sin más por el momento quedo a sus órdenes.
                </p>
            </div>

            {/* Firma */}
            <div className="mt-10">
                <div className="text-left mb-16">
                    <p className="font-bold tracking-widest mb-0.5">A T E N T A M E N T E</p>
                    <p className="italic text-[9pt]">Excelencia en Educación Tecnológica®</p>
                    <p className="italic text-[9pt]">En su ideal de servicio, reside la grandeza del hombre®</p>
                </div>

                <div className="text-left font-bold mt-16">
                    <p>{formData.firmanteNombre || "OMAR CASTILLO CASTULO"}</p>
                    <p>{formData.firmanteCargo || "JEFE DEL DEPTO. DE ELÉCTRICA Y ELECTRÓNICA"}</p>
                </div>
            </div>

            {/* Referencias */}
            <div className="mt-4 text-[9pt]">
                <p>c.c.p. Archivo</p>
                <p>OCC/vagt*</p>
            </div>

            {/* Footer */}
            <div className="absolute bottom-2 left-0 right-0 px-8">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
