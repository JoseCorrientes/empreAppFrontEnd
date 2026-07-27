import type { ColumnDef } from "@tanstack/react-table";
import type { Material } from "../interfaces/material.interface";
import { ActiveStatusCell } from "./ActiveStatusCell";

export const getColumns = (
  onImageClick: (material: Material) => void,
): ColumnDef<Material>[] => [
  {
    accessorKey: "name",
    header: "Producto",
    cell: ({ row }) => {
      const material = row.original;
      return (
        <button
          className="text-left font-medium text-slate-800 bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/50 rounded-md py-1 block w-full truncate cursor-pointer transition-colors"
          onClick={() => alert(`Se empieza a Editar material ${material.name}`)}
        >
          {material.name}
        </button>
      );
    },
  },

  {
    accessorKey: "costPerUnit",
    header: () => <div className="text-center">$xU</div>,
    cell: ({ row }) => {
      // Se le pide al motro el valor numerico de esa celda
      const amount = parseFloat(row.getValue("costPerUnit"));
      //Lo formateamos usando la herramienta de js
      const formatted = new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
      }).format(amount);
      return <div className="font-medium text-center">{formatted}</div>;
    },
  },
  {
    accessorKey: "quantity",
    header: "Stock",
  },
  {
    accessorKey: "unit",
    header: "Unidad",
  },
  {
    accessorKey: "active",
    header: "Activo",
    cell: ({ row }) => {
      const material = row.original;
      return <ActiveStatusCell material={material} />;
    },
  },
  {
    accessorKey: "createdAt",
    header: "Creado",
    cell: ({ row }) => {
      const date = new Date(row.original.createdAt);
      return date.toLocaleDateString("es-Ar"); //formato dd/mm/aaaa
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Actualizado",
    cell: ({ row }) => {
      const date = new Date(row.original.updatedAt);
      return date.toLocaleDateString("es-Ar");
    },
  },
  {
    id: "viewImages",
    header: "Imágenes",
    cell: ({ row }) => {
      const material = row.original;
      const hasImages = material.images && material.images.length > 0;

      return (
        <button
          type="button"
          onClick={() => onImageClick(material)}
          className={`text-xs font-medium px-2.5 py-1.5 rounded transition-colors ${
            hasImages
              ? "cursor-pointer bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press)"
              : "bg-slate-50 text-(--text-inactive) cursor-pointer"
          }`}
        >
          {hasImages ? `📷 Ver (${material.images?.length})` : "Sin fotos"}
        </button>
      );
    },
  },
  {
    id: "actions",
    header: "Accion",
    cell: ({ row }) => {
      const material = row.original;
      return (
        <button
          onClick={() =>
            alert(`Acciones administrativas para: ${material.name}`)
          }
          className="text-xs p-1.5 rounded font-bold cursor-pointer w-full bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press)"
        >
          ...
        </button>
      );
    },
  },
];
