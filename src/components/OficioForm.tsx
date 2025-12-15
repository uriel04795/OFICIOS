
import { useState } from "react";
import { OficioType, oficioTemplates, CampoEditable } from "@/data/oficioTemplates";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PenLine, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface OficioFormData {
  [key: string]: string;
}

interface OficioFormProps {
  oficioType: OficioType;
  formData: OficioFormData;
  onChange: (data: OficioFormData) => void;
}

export function OficioForm({ oficioType, formData, onChange }: OficioFormProps) {
  const template = oficioTemplates.find((t) => t.id === oficioType);
  const [visibleSubjects, setVisibleSubjects] = useState(6);

  if (!template) return null;

  const handleChange = (field: string, value: string) => {
    onChange({ ...formData, [field]: value });
  };

  // Filtrado específico para liberacion_actividades_psp para agrupar materias
  const isLiberacion = oficioType === "liberacion_actividades_psp";

  let fieldsToRender = template.camposEditables;

  if (isLiberacion) {
    // Separar campos no-materia y campos materia
    fieldsToRender = template.camposEditables.filter(campo => {
      const match = campo.id.match(/^(no|materia|grupo)(\d+)$/);
      if (match) {
        const index = parseInt(match[2]);
        return index <= visibleSubjects;
      }
      return true;
    });
  }

  const handleAddSubject = () => {
    if (visibleSubjects < 12) setVisibleSubjects(prev => prev + 1);
  };

  const handleRemoveSubject = () => {
    if (visibleSubjects > 1) {
      // Limpiar datos al remover? Opcional
      const i = visibleSubjects;
      onChange({
        ...formData,
        [`no${i}`]: "",
        [`materia${i}`]: "",
        [`grupo${i}`]: ""
      });
      setVisibleSubjects(prev => prev - 1);
    }
  };

  return (
    <Card className="border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2 text-foreground">
          <PenLine className="w-5 h-5 text-accent" />
          Campos Editables (en negrita)
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Estos son los campos que aparecerán en negrita en el oficio
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fieldsToRender.map((campo: CampoEditable) => (
            <div key={campo.id} className="space-y-2">
              {campo.tipo === "checkbox" ? (
                <div className="flex items-center space-x-2 h-10">
                  <Checkbox
                    id={campo.id}
                    checked={formData[campo.id] === "true" || (formData[campo.id] === undefined && campo.placeholder === "true")}
                    onCheckedChange={(checked) => handleChange(campo.id, checked ? "true" : "false")}
                  />
                  <Label htmlFor={campo.id} className="cursor-pointer">{campo.label}</Label>
                </div>
              ) : (
                <>
                  <Label htmlFor={campo.id} className="text-sm font-medium">
                    {campo.label}
                  </Label>
                  <Input
                    id={campo.id}
                    type="text"
                    value={formData[campo.id] || ""}
                    onChange={(e) => handleChange(campo.id, e.target.value)}
                    placeholder={campo.placeholder}
                    className="editable-field font-semibold"
                  />
                </>
              )}
            </div>
          ))}
        </div>

        {isLiberacion && (
          <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
            <Button
              onClick={handleAddSubject}
              disabled={visibleSubjects >= 12}
              variant="outline"
              className="flex text-black border-black/20 hover:bg-gray-100 items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Agregar Materia
            </Button>
            {visibleSubjects > 1 && (
              <Button
                onClick={handleRemoveSubject}
                variant="ghost"
                className="text-red-500 hover:text-red-700 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Quitar
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
