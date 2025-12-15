import { OficioFormData } from "../OficioForm";
import { oficioTemplates } from "@/data/oficioTemplates";

interface Props {
    formData: OficioFormData;
}

export function OficioLiberacionActividadesPSP({ formData }: Props) {
    const template = oficioTemplates.find((t) => t.id === "liberacion_actividades_psp")!;

    return (
        <div
            className="bg-white text-black w-[216mm] h-[279mm] print:w-[216mm] print:h-[279mm] mx-auto shadow-lg print:shadow-none relative overflow-hidden"
            style={{ fontFamily: "Arial, sans-serif", fontSize: "10pt", padding: "1.5cm 2cm" }}
        >
            {/* Título del Instituto */}
            <div className="text-center mb-4 leading-none font-bold tracking-tight">
                <p>INSTITUTO TECNOLÓGICO DE CUAUTLA</p>
                <p>SUBDIRECCIÓN ACADÉMICA</p>
                <p>DEPARTAMENTO DE ELÉCTRICA Y ELECTRÓNICA</p>
            </div>

            {/* Fecha y Asunto */}
            <div className="flex flex-col items-end mb-4 text-[9pt] leading-tight">
                <div className="flex items-center gap-1 mb-1">
                    <span>H.H. Cuautla, Mor., a</span>
                    <span className="bg-black text-white font-bold px-1">{formData.fecha || "15/DICIEMBRE/2025"}</span>
                </div>
                <div className="text-right">
                    <p className="font-bold">ASUNTO: Constancia de liberación de</p>
                    <p className="font-bold pl-16">Actividades frente a grupo</p>
                </div>
            </div>

            {/* Destinatario */}
            <div className="mb-4 font-bold text-[10pt] leading-tight uppercase relative">
                <div className="inline-block mb-0.5">
                    {formData.destinatarioNombre || "JOSE LUIS EGUIA RIVAS"}
                </div>
                <br />
                <div className="inline-block mb-0.5">
                    {formData.destinatarioCargo || "JEFE DEL DEPTO. DE RECURSOS HUMANOS"}
                </div>
                <p>PRESENTE</p>
            </div>

            {/* Cuerpo */}
            <div className="text-justify text-[10pt] leading-snug mb-3">
                <p>
                    El que suscribe, Jefe del Departamento de Sistemas y Computación, me permito hacer constar que el <span className="font-bold">C.</span> <span className="font-bold uppercase">
                        {formData.nombreDocente || "MENDEZ BLANCO LETICIA"}
                    </span>, ha concluido satisfactoriamente la impartición de las materias asignadas en el <span className="font-bold uppercase">
                        semestre {formData.semestre || "ENERO – JUNIO 2025"}
                    </span>, las cuales se enlistan a continuación:
                </p>
            </div>

            {/* Tabla de Materias */}
            <div className="mb-3 flex justify-center">
                <table className="w-[85%] border-collapse border border-black" style={{ fontSize: "8pt" }}>
                    <thead>
                        <tr className="border-b border-black">
                            <th className="border-r border-black p-0.5 text-center font-bold font-['Arial_Black'] w-8">No.</th>
                            <th className="border-r border-black p-0.5 text-center font-bold font-['Arial_Black']">MATERIA</th>
                            <th className="p-0.5 text-center font-bold font-['Arial_Black'] w-24">GRUPO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(() => {
                            const customRows = [];
                            for (let i = 1; i <= 12; i++) {
                                // Verificar si hay algún dato en la fila para incluirla
                                if (formData[`materia${i}`] || formData[`grupo${i}`] || formData[`no${i}`]) {
                                    customRows.push({
                                        no: formData[`no${i}`], // El número ahora viene del formulario
                                        m: formData[`materia${i}`],
                                        g: formData[`grupo${i}`]
                                    });
                                }
                            }

                            // Si no hay filas personalizadas, usar las predeterminadas con sus números
                            const rowsToRender = customRows.length > 0 ? customRows : [
                                { no: "1", m: "SOFT.APLI.EJEC.", g: "1G2 3" },
                                { no: "2", m: "LENG. Y AUTOMATAS II", g: "1R7 1" },
                                { no: "3", m: "PROG. ORIENTADA A OBJ.", g: "2R2 5" },
                                { no: "4", m: "REDES DE COMP.", g: "2R6 3" },
                                { no: "5", m: "SIMULACION", g: "4R5 3" },
                                { no: "6", m: "ADMON. BASES DE DATOS", g: "3R6 1" },
                            ];

                            return rowsToRender.map((row, i) => (
                                <tr key={i} className="border-t border-black h-4">
                                    <td className="border-r border-black p-0 text-center font-bold relative align-middle">
                                        <span className="inline-block">{row.no || (i + 1)}</span>
                                    </td>
                                    <td className="border-r border-black p-0 text-center relative align-middle">
                                        <span className="w-auto inline-block uppercase font-bold leading-3">{row.m}</span>
                                    </td>
                                    <td className="p-0 text-center relative align-middle">
                                        <span className="w-auto inline-block uppercase font-bold leading-3">{row.g}</span>
                                    </td>
                                </tr>
                            ));
                        })()}
                    </tbody>
                </table>
            </div>

            {/* Texto Intermedio */}
            <p className="text-[10pt] mb-1">Así también se informa el cumplimiento de las actividades que a continuación se detallan:</p>

            {/* Tabla de Actividades */}
            <div className="mb-2">
                <table className="w-full border-collapse border border-black" style={{ fontSize: "8pt" }}>
                    <thead>
                        <tr className="border-b border-black">
                            <th className="border-r border-black p-0.5 text-center font-bold font-['Arial_Black'] w-8">No</th>
                            <th className="border-r border-black p-0.5 text-center font-bold font-['Arial_Black']">ACTIVIDADES</th>
                            <th className="border-r border-black p-0.5 text-center font-bold font-['Arial_Black'] w-10">SI</th>
                            <th className="p-0.5 text-center font-bold font-['Arial_Black'] w-10">NO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            "La elaboración y entrega de la instrumentación didáctica",
                            "La elaboración y entrega de instrumentos de evaluación",
                            "El 100% del contenido de los programas de estudio",
                            "La entrega en tiempo y forma de calificaciones parciales y finales",
                            "La entrega en tiempo y forma del reporte final",
                            "La entrega en tiempo y forma de evidencias de evaluación",
                            "Portafolio de evidencias",
                            "Asistencia a aula",
                            "Desempeño frente a grupo"
                        ].map((act, i) => {
                            const actKey = `actividad${i + 1}`;
                            // Por defecto es SI (true) si no está definido o es string "true"
                            const isChecked = formData[actKey] === "true" || formData[actKey] === undefined;

                            return (
                                <tr key={i} className="border-t border-black h-4">
                                    <td className="border-r border-black px-1.5 py-0 text-left align-middle">{i + 1}</td>
                                    <td className="border-r border-black px-1.5 py-0 text-left align-middle">{act}</td>
                                    <td className="border-r border-black p-0 text-center align-middle">
                                        {isChecked && <span className="font-bold text-[7pt]">X</span>}
                                    </td>
                                    <td className="p-0 text-center align-middle">
                                        {!isChecked && <span className="font-bold text-[7pt]">X</span>}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Tabla Recomendación + Comentarios */}
            <div className="mb-3">
                <table className="w-full border-collapse border border-black mb-1" style={{ fontSize: "8pt" }}>
                    <tbody>
                        <tr className="h-4">
                            <td className="border-r border-black pl-2 py-0 align-middle w-[84%]">Se recomienda su recontratación</td>
                            <td className="border-r border-black p-0 text-center w-[8%] align-middle">
                                {(() => {
                                    const isChecked = formData.recomienda === "true" || formData.recomienda === undefined;
                                    return isChecked && <span className="font-bold text-[7pt]">X</span>;
                                })()}
                            </td>
                            <td className="w-[8%] text-center align-middle">
                                {(() => {
                                    const isChecked = formData.recomienda === "true" || formData.recomienda === undefined;
                                    return !isChecked && <span className="font-bold text-[7pt]">X</span>;
                                })()}
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div className="flex items-end mt-0.5">
                    <span className="text-[9pt] mr-2">Comentarios:</span>
                    <div className="border-b border-black flex-grow h-3"></div>
                </div>
            </div>

            {/* Despedida */}
            <p className="text-[10pt] mb-4">Agradeciendo su atención, me es grato quedar de usted.</p>

            {/* Atentamente */}
            <div className="text-center mb-4">
                <p className="font-bold tracking-[0.2em] text-[10pt] mb-0.5">A T E N T A M E N T E</p>
                <p className="italic text-[8pt]">"Excelencia en Educación Tecnológica®"</p>
                <p className="italic text-[8pt]">"En su ideal de servicio, reside la grandeza del hombre®"</p>
            </div>

            {/* Contenedor de Firmas */}
            <div className="mt-16 px-10 flex justify-between items-start text-center text-[#000000]">
                {/* Firma Izquierda */}
                <div className="w-[35%]">
                    <div className="border-t border-black w-full mb-0.5"></div>
                    <div className="inline-block mb-[1px]">
                        <p className="font-bold text-[8pt] uppercase leading-none">{formData.firmante1Nombre || "OMAR CASTILLO CÁSTULO"}</p>
                    </div>
                    <div className="flex flex-col items-center leading-none">
                        <span className="font-bold text-[8pt] uppercase mb-[1px] block w-fit mx-auto">JEFE DEL DEPARTAMENTO DE</span>
                        <span className="font-bold text-[8pt] uppercase block w-fit mx-auto">ELÉCTRICA Y ELECTRÓNICA</span>
                    </div>
                </div>

                {/* Firma Derecha con Vo. Bo. alineado al inicio del bloque */}
                <div className="w-[35%] text-[#000000] relative">
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                        <span className="font-bold text-[8pt]">{formData.voBo || "Vo. Bo."}</span>
                    </div>
                    <div className="border-t border-black w-full mb-0.5"></div>
                    <div className="inline-block mb-0.5">
                        <p className="font-bold text-[8pt] uppercase leading-none">{formData.firmante2Nombre || "OSCAR JIMENEZ ESTEVEZ"}</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="font-bold text-[8pt] uppercase leading-none">{formData.firmante2Cargo || "SUBDIRECTOR ACADÉMICO"}</span>
                    </div>
                </div>
            </div>

            {/* Referencias */}
            <div className="text-[8pt] mt-4 pl-1">
                <p>c.p.p. Archivo</p>
                <p>OCC/vagt*</p>
            </div>
        </div>
    );
}
