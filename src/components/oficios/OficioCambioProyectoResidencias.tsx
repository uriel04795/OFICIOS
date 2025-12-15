import { OficioFormData } from "../OficioForm";
import { institucionData } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioCambioProyectoResidencias({ formData }: Props) {
    return (
        <div className="bg-white text-black p-12 w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative overflow-hidden" style={{ fontFamily: "Arial, sans-serif", fontSize: "11pt" }}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-16 object-contain" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-32 object-contain mb-1" />
                    <div className="text-right text-[10pt]">
                        <p className="font-bold">{institucionData.nombre}</p>
                        <p className="text-[9pt]">{institucionData.subdireccion}</p>
                        <p className="text-[9pt]">{institucionData.departamento}</p>
                    </div>
                </div>
            </div>

            {/* Fecha y Numero de Oficio */}
            <div className="text-right mb-12 text-sm font-bold">
                <p>{formData.lugarFecha || "Cuautla, Morelos, 01/OCTUBRE/2025"}</p>
                <br />
                <p>{formData.numeroOficio || "Oficio No. ITC/SA/DEE-384/2025"}</p>
            </div>

            {/* Destinatario */}
            <div className="mb-8 font-bold text-sm">
                <p className="uppercase">{formData.destinatarioNombre || "ROBERTO ABRAHAM CARRILLO GALLARDO"}</p>
                <p className="uppercase">{formData.destinatarioCargo || "JEFE DEL DEPARTAMENTO DE GESTIÓN TECNOLÓGICA Y VINCULACIÓN"}</p>
                <p>PRESENTE</p>
            </div>

            {/* Cuerpo */}
            <div className="text-justify mb-8 leading-relaxed">
                <p>
                    Por este medio reciba un cordial y afectuoso saludo, al mismo tiempo le solicito el cambio del nombre del proyecto del estudiante{" "}
                    {formData.nombreEstudiante || "Bodillo Maldonado Kevin Emmanuel"},
                    {" "}{formData.dictamen || "en el dictamen 6"}, de la Carrera de{" "}
                    {formData.carrera || "Ingeniería en Electrónica"}, con numero de control{" "}
                    {formData.numeroControl || "20680778"}, quedando de la siguiente manera:{" "}
                    {formData.nuevoProyecto || "Reacondicionamiento de equipo de oftalmología RM-100 en el área de oftalmología"}.
                </p>
            </div>

            <div className="mb-20">
                <p>Sin más por el momento, agradeciendo la atención prestada, quedo de usted</p>
            </div>

            {/* Atentamente */}
            <div className="mb-24">
                <p className="font-bold tracking-widest mb-1">A T E N T A M E N T E</p>
                <p className="italic text-[8pt] font-medium">Excelencia en Educación Tecnológica®</p>
                <p className="italic text-[8pt] font-medium">En su ideal de servicio, reside la grandeza del hombre®</p>
            </div>

            {/* Firma */}
            <div className="mb-4 font-bold text-sm">
                <p className="uppercase">{formData.firmanteNombre || "ING. OMAR CASTILLO CÁSTULO"}</p>
                <p className="uppercase">{formData.firmanteCargo || "JEFE DEL DEPARTAMENTO DE ELÉCTRICA Y ELECTRÓNICA"}</p>
            </div>

            {/* CCP */}
            <div className="text-[9pt] mb-4">
                <p>ccp. Archivo</p>
                <p>OCC/vagt*</p>
            </div>

            {/* Footer */}
            <div className="absolute bottom-8 left-0 right-0 px-8">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
