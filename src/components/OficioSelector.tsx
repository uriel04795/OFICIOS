import { oficioTemplates, OficioType } from "@/data/oficioTemplates";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Users, Award, Bus, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface OficioSelectorProps {
  selectedType: OficioType | null;
  onSelect: (type: OficioType) => void;
}

const iconMap: Record<OficioType, React.ReactNode> = {
  creditos_complementarios: <Award className="w-6 h-6" />,
  justificantes: <FileText className="w-6 h-6" />,
  comision_titulacion: <Award className="w-6 h-6" />,
  asignacion_sinodales: <Users className="w-6 h-6" />,
  cambio_proyecto_residencias: <RefreshCcw className="w-6 h-6" />,
  solicitud_transporte: <Bus className="w-6 h-6" />,
  carta_aceptacion_ss: <FileText className="w-6 h-6" />,
  carta_liberacion_ss: <FileText className="w-6 h-6" />,
  solicitud_transferencia_bancaria: <FileText className="w-6 h-6" />,
  liberacion_proyecto_titulacion: <Award className="w-6 h-6" />,
  liberacion_actividades_psp: <Users className="w-6 h-6" />,
};

export function OficioSelector({ selectedType, onSelect }: OficioSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {oficioTemplates.map((template) => (
        <Card
          key={template.id}
          onClick={() => onSelect(template.id)}
          className={cn(
            "cursor-pointer transition-all duration-200 hover:shadow-md hover:border-accent",
            selectedType === template.id
              ? "border-2 border-accent bg-accent/5 shadow-md"
              : "border-border hover:bg-muted/50"
          )}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "p-2 rounded-lg transition-colors",
                  selectedType === template.id
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {iconMap[template.id]}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-foreground truncate">
                  {template.nombre}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {template.descripcion}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
