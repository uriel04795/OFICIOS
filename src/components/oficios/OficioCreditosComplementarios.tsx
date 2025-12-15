import { OficioFormData } from "../OficioForm";
import { oficioTemplates } from "@/data/oficioTemplates";
import headerSepTecnm from "@/assets/header-sep-tecnm.png";
import headerItc from "@/assets/header-itc-new.png";
import footer2025 from "@/assets/footer-2025.png";

interface Props {
  formData: OficioFormData;
}

export function OficioCreditosComplementarios({ formData }: Props) {
  const template = oficioTemplates.find((t) => t.id === "creditos_complementarios")!;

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

      {/* Título */}
      <div className="text-center mt-8 mb-8">
        <p className="font-bold text-[11.5pt] uppercase tracking-wide">CONSTANCIA DE CUMPLIMIENTO DE ACTIVIDAD COMPLEMENTARIA</p>
      </div>

      {/* Destinatarios */}
      <div className="mb-8 text-[11.5pt] leading-tight">
        <p className="font-bold uppercase">{formData.destinatarioNombre || "M.C. MOISES ROMÁN SEDEÑO"}</p>
        <p className="font-bold uppercase">{formData.destinatarioCargo || "JEFE DEL DEPARTAMENTO DE SERVICIOS ESCOLARES"}</p>
        <p className="font-bold">P R E S E N T E.</p>
      </div>

      {/* Cuerpo */}
      <div className="text-justify text-[11.5pt] leading-relaxed mb-4">
        <p className="mb-4">
          <span style={{ marginLeft: "3em" }}>La que suscribe, Jefe de </span>
          <span className="font-bold">Eléctrica y Electrónica</span> por este medio se permite hacer de su conocimiento que él o la estudiante{" "}
          <span className="font-bold">{formData.nombreEstudiante || "TANIA ESMERALDA PACHECO DÁVILA"}</span> con número de control{" "}
          <span className="font-bold">{formData.numeroControl || "22680652"}</span> de la carrera de{" "}
          <span className="font-bold">{formData.carrera || "INGENIERÍA EN MECATRÓNICA"}</span>, ha cumplido su actividad complementaria con la participación en{" "}
          <span className="font-bold">"{formData.actividad || "MOOC's \"FORO DE INNOVACIÓN DIGITAL, PROGRAMA DE ALDEAS DIGITALES MORELOS 2024\""}"</span>, con el nivel de desempeño{" "}
          <span className="font-bold underline">{formData.nivelDesempeno || "Excelente"}</span> y un valor numérico{" "}
          <span className="font-bold underline">{formData.valorNumerico || "4"}</span>, durante el período escolar{" "}
          <span className="font-bold underline">{formData.periodoEscolar || "Agosto-Diciembre 2025"}</span>{" "}
          con un valor curricular de{" "}
          <span className="font-bold underline">{formData.creditos || "1 (UNO)"}</span> créditos.
        </p>
      </div>

      <div className="text-justify text-[11.5pt] leading-relaxed mb-8">
        <p>
          <span style={{ marginLeft: "3em" }}>Se extiende la presente en la H.H. Cuautla, Mor., a los </span>
          {formData.diaMes || "05"} días del mes de {formData.mes || "Septiembre"} del año {formData.anio || "2025"}.
        </p>
      </div>

      {/* Firma */}
      <div className="mt-8 text-[11.5pt] grid grid-cols-2 gap-12">
        <div className="text-left">
          <p className="font-bold tracking-widest mb-0.5">A T E N T A M E N T E</p>
          <p className="italic text-[9pt]">Excelencia en Educación Tecnológica®</p>
          <p className="italic text-[9pt]">"En su ideal de Servicio reside la grandeza del hombre"</p>

          <div className="mt-16">
            <p className="font-bold uppercase">{formData.firmante1Nombre || "OMAR CASTILLO CASTULO"}</p>
            <p className="font-bold uppercase">{formData.firmante1Cargo || "JEFE DEL DEPTO. DE ELÉCTRICA Y ELECTRONICA"}</p>
          </div>

          {/* Referencias */}
          <div className="mt-2 text-[10pt]">
            <p>c.c.p. Archivo</p>
            <p>OCC/vagt*</p>
          </div>
        </div>

        <div className="text-left">
          <p className="font-bold tracking-widest mb-0.5">{formData.voBo || "Vo.Bo."}</p>
          <p className="italic text-[9pt] opacity-0">Placeholder</p>
          <p className="italic text-[9pt] opacity-0">Placeholder</p>

          <div className="mt-16">
            <p className="font-bold uppercase">{formData.firmante2Nombre || "OSCAR JIMÉNEZ ESTÉVEZ"}</p>
            <p className="font-bold uppercase">{formData.firmante2Cargo || "SUBDIRECTOR ACADÉMICO"}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-2 left-0 right-0 px-8">
        <img src={footer2025} alt="2025 Año de La Mujer Indígena" className="w-full object-contain" />
      </div>
    </div>
  );
}
