import { OficioFormData } from "../OficioForm";
import { oficioTemplates } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
    formData: OficioFormData;
}

export function OficioJustificante({ formData }: Props) {
    const template = oficioTemplates.find((t) => t.id === "justificantes")!;

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "11.5pt", padding: "1.5cm 2cm" }}
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <img src={headerSepTecnm} alt="SEP Educación TecNM" className="h-20 object-contain" />
                <div className="flex flex-col items-end">
                    <img src={headerItc} alt="Instituto Tecnológico de Cuautla" className="h-20 object-contain mb-1" />
                    <div className="text-right text-[7pt] leading-tight">
                        <p className="font-bold" style={{ whiteSpace: "nowrap" }}>Instituto Tecnológico de Cuautla</p>
                        <p>Subdirección Académica</p>
                        <p style={{ whiteSpace: "nowrap" }}>Departamento de Eléctrica y Electrónica</p>
                    </div>
                </div>
            </div>

            {/* Fecha y Oficio */}
            <div className="text-right text-[11.5pt] mb-6">
                <p className="font-bold">Cuautla, Morelos, {formData.fecha || "01/DICIEMBRE/2025"}</p>
                <p className="font-bold">Oficio No. {formData.numeroOficio || "ITC-SA-DEE/539/2025"}</p>
            </div>

            {/* Asunto */}
            <div className="text-right font-bold text-[11.5pt] mb-8">
                <p>Asunto: JUSTIFICANTE</p>
            </div>

            {/* Destinatario */}
            <div className="mb-8 text-[11.5pt] font-bold leading-tight">
                <p>DOCENTE DEL INSTITUTO DE CUAUTLA</p>
                <p>PRESENTE</p>
            </div>

            {/* Cuerpo */}
            <div className="text-justify text-[11.5pt] leading-relaxed">
                <p className="mb-4">
                    Por este medio reciba un afectuoso saludo, al mismo tiempo le informo que el estudiante{" "}
                    <span className="font-bold">{formData.nombreEstudiante || "MORALES GALLEGOS JOSÉ LUIS"}</span>, con numero de control{" "}
                    <span className="font-bold">{formData.numeroControl || "22680644"}</span>, de la carrera de{" "}
                    <span className="font-bold">{formData.carrera || "Ingeniería en Mecatrónica"}</span>, {" "}
                    {formData.motivo || "en el evento Innovatecnm etapa Nacional, llevado a cabo en el Tecnológico de Pachuca."}
                </p>
                <p className="mb-4">
                    Por lo cual le solicito de la manera más atenta se justifique la inasistencia en aula y se reprograme cualquier actividad que se haya realizado a partir del día{" "}
                    <span className="font-bold">{formData.periodo || "25 al 28 de Noviembre del presente"}</span>
                </p>
                <p className="mb-8">
                    Agradeciendo de antemano la atención prestada, quedo de usted.
                </p>
            </div>

            {/* Firma */}
            <div className="mt-8">
                <div className="text-left mb-16">
                    <p className="font-bold tracking-widest mb-0.5">A T E N T A M E N T E</p>
                    <p className="italic text-[9pt]">Excelencia en Educación Tecnológica®</p>
                    <p className="italic text-[9pt]">En su ideal de Servicio reside la grandeza del Hombre®</p>
                </div>

                <div className="text-left font-bold mt-16">
                    <p>OMAR CASTILLO CASTULO</p>
                    <p>JEFE DEL DEPARTAMENTO DE ELECTRICA Y ELECTRÓNICA</p>
                </div>
            </div>

            {/* Referencias */}
            <div className="mt-4 text-[10pt]">
                <p>ccp. Archivo</p>
                <p>OCC/vagt*</p>
            </div>

            {/* Footer */}
            <div className="absolute bottom-2 left-0 right-0 px-8">
                <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
            </div>
        </div>
    );
}
