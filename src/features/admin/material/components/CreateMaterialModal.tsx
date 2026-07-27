import React, { useEffect, useState, type ReactNode } from "react";
import { type CreateMaterialInput } from "../interfaces/material.interface";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
interface CreateMaterialModalProps {
  title: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
  onSubmit: (data: CreateMaterialInput) => void;
  isSubmitting: boolean;
  children?: ReactNode;
}

const INITIAL_STATE: CreateMaterialInput = {
  name: "",
  quantity: "",
  unit: "unidad",
  costPerUnit: "",
  active: true,
};

export const CreateMaterialModal = ({
  title,
  isOpen,
  onClose,
  onSubmit,
  isSubmitting,
  children,
}: CreateMaterialModalProps) => {
  const [formData, setFormData] = useState<CreateMaterialInput>(INITIAL_STATE);

  const resetAndClose = () => {
    setFormData(INITIAL_STATE);
    console.log("Aca hace el inicializacion de FormData");
    onClose?.();
  };

  //   useEffect(()=>{
  //     if (!isOpen) setFormData(INITIAL_STATE)
  //   },[isOpen])

  const handleClose = () => {
    setFormData(INITIAL_STATE);
    onClose?.();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "number"
          ? value === ""
            ? ""
            : Number(value)
          : type === "checkbox"
            ? (e.target as HTMLInputElement).checked
            : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    onSubmit(formData);
    resetAndClose();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}

      <DialogContent className="sm:max-w-[425px] bg-(--bg-label) shadow-md p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-lg text-(--title-card)">
            {title}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4 py-2 text-xs">
          {/* 1. Nombre */}
          <div className="flex flex-col gap-1">
            <label className="font-semibold text-foreground">Nombre</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Ej: Resina Epoxi"
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full rounded-md border p-2 bg-background focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {/* 2 y 3. Cantidad y Unidad en paralelo */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="font-semibold text-foreground">Cantidad</label>
              <input
                type="number"
                name="quantity"
                min="0"
                step="any"
                required
                value={formData.quantity}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full rounded-md border p-2 bg-background focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold text-foreground">Unidad</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full rounded-md border p-2 bg-background focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer"
              >
                <option value="unidad">Unidad</option>
                <option value="gramo">Gramo</option>
                <option value="litro">Litro</option>
                <option value="hora">Hora</option>
              </select>
            </div>
          </div>

          {/* 4. Costo por Unidad */}
          <div className="flex flex-col gap-1">
            <label className="font-semibold text-foreground">
              Costo por Unidad ($)
            </label>
            <input
              type="number"
              name="costPerUnit"
              min="0"
              step="any"
              required
              value={formData.costPerUnit}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full rounded-md border p-2 bg-background focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {/* 5. Checkbox Activo */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="active"
              name="active"
              checked={formData.active}
              onChange={handleChange}
              disabled={isSubmitting}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
            />
            <label
              htmlFor="active"
              className="font-medium text-foreground cursor-pointer select-none"
            >
              Material Activo
            </label>
          </div>

          {/* Botón de Submit */}
          <div className="flex flex-col sm:flex-row sm:justify-end font-bold gap-2 pt-2 w-full">
            <Button
              type="submit"
              disabled={isSubmitting || !formData.name.trim()}
              className="text-sm font-semibold border-0 rounded-md px-4 py-4 text-(--name-button) bg-(--bg-button) hover:bg-(--bg-button-press) cursor-pointer"
            >
              {isSubmitting ? "Creando..." : "Crear Material"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
