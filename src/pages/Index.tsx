import { useState, useRef } from "react";
import { OficioSelector } from "@/components/OficioSelector";
import { OficioForm, OficioFormData } from "@/components/OficioForm";
import { OficioPreview } from "@/components/OficioPreview";
import { OficioType, oficioTemplates } from "@/data/oficioTemplates";
import { Button } from "@/components/ui/button";
import { Printer, ChevronLeft, FileText, Eye, PenLine } from "lucide-react";
import { useReactToPrint } from "react-to-print";

const Index = () => {
  const [selectedType, setSelectedType] = useState<OficioType | null>(null);
  const [formData, setFormData] = useState<OficioFormData>({});
  const [activeTab, setActiveTab] = useState<"editor" | "preview">("editor");
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Oficio_ITC-SA-DEE_${formData.numeroOficio || "sin_numero"}_${formData.anio || ""}`,
  });

  const handleSelectType = (type: OficioType) => {
    setSelectedType(type);
    // Inicializar con valores placeholder
    const template = oficioTemplates.find(t => t.id === type);
    if (template) {
      const initialData: OficioFormData = {};
      template.camposEditables.forEach(campo => {
        initialData[campo.id] = campo.placeholder;
      });
      setFormData(initialData);
    }
  };

  const handleReset = () => {
    setSelectedType(null);
    setFormData({});
    setActiveTab("editor");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="header-gradient text-primary-foreground py-6 px-4 no-print">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">Generador de Oficios</h1>
              <p className="text-sm opacity-90">Instituto Tecnológico de Cuautla - Departamento de Eléctrica y Electrónica</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!selectedType ? (
          <div className="animate-fade-in">
            <div className="text-center mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Selecciona el tipo de oficio
              </h2>
              <p className="text-muted-foreground">
                Elige una plantilla para comenzar a redactar tu oficio
              </p>
            </div>
            <OficioSelector selectedType={selectedType} onSelect={handleSelectType} />
          </div>
        ) : (
          <div className="animate-fade-in">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
              <Button
                variant="ghost"
                onClick={handleReset}
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                Cambiar tipo de oficio
              </Button>

              <div className="flex items-center gap-2">
                {/* Tab buttons for mobile */}
                <div className="flex bg-muted rounded-lg p-1 lg:hidden">
                  <Button
                    variant={activeTab === "editor" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab("editor")}
                    className="flex items-center gap-2"
                  >
                    <PenLine className="w-4 h-4" />
                    Editor
                  </Button>
                  <Button
                    variant={activeTab === "preview" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab("preview")}
                    className="flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Vista Previa
                  </Button>
                </div>

                <Button
                  onClick={() => handlePrint()}
                  className="btn-institutional flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir / PDF
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Editor - visible on desktop always, on mobile only when activeTab is editor */}
              <div className={`${activeTab === "editor" ? "block" : "hidden"} lg:block no-print`}>
                <OficioForm
                  oficioType={selectedType}
                  formData={formData}
                  onChange={setFormData}
                />
              </div>

              {/* Preview - visible on desktop always, on mobile only when activeTab is preview */}
              <div className={`${activeTab === "preview" ? "block" : "hidden"} lg:block no-print`}>
                <div className="sticky top-4">
                  <h3 className="text-lg font-semibold mb-4 text-foreground flex items-center gap-2 lg:block hidden">
                    <Eye className="w-5 h-5 text-accent inline mr-2" />
                    Vista Previa
                  </h3>
                  <div className="overflow-auto max-h-[calc(100vh-200px)] border rounded-lg">
                    <div className="transform scale-[0.5] origin-top-left w-[200%] lg:scale-[0.55] lg:w-[182%]">
                      <OficioPreview oficioType={selectedType} formData={formData} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hidden print area */}
            <div className="hidden print:block" style={{ display: "none" }}>
              <div ref={printRef}>
                <OficioPreview oficioType={selectedType} formData={formData} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-muted py-4 mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Instituto Tecnológico de Cuautla - Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
