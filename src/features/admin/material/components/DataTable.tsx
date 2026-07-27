import { type Material } from "../interfaces/material.interface";
import {
  useReactTable,
  type ColumnDef,
  flexRender,
  getCoreRowModel,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

//definimos las propiedades que va a recibir nuestra tabla
interface DataTableProps {
  columns: ColumnDef<Material>[];
  data: Material[];
}

const getColumnStyles = (columnId: string, isHeader = false): string => {
  const headerTextColor = "text-sm font-medium text-(--name-field)";

  const styles: Record<string, string> = {
    //Mobile: El nombre ocupa un buen espacio para no cortarse
    name: `min-w-[150px] w-full truncate text-left align-middle ${isHeader ? headerTextColor : ""}`,

    // Mobile: El precio se muestra al lado, alineado a la derecha
    costPerUnit: `w-[85px] min-w-[85px] text-center align-middle ${isHeader ? headerTextColor : ""}`,
    // Mobile: El stock aparece al desplazar hacia la derecha
    quantity: `hidden md:table-cell w-[80px] min-w-[80px] text-center align-middle ${isHeader ? headerTextColor : ""}`,
    // Escritorio: Unidad se oculta en celulares y se activa solo en pantallas medianas (md)
    unit: `hidden md:table-cell min-w-[90px]  w-[90px] text-center align-middle ${isHeader ? headerTextColor : ""}`,
    active: `hidden md:table-cell min-w-[80px] w-[80px] text-center align-middle ${isHeader ? headerTextColor : ""}`,
    createdAt: `hidden md:table-cell min-w-[110px] w-[110px] text-center align-middle ${isHeader ? headerTextColor : ""}`,
    updatedAt: `hidden md:table-cell min-w-[110px] w-[110px] text-center align-middle ${isHeader ? headerTextColor : ""}`,
    viewImages: `w-[120px] min-w-[120px] text-center ${isHeader ? headerTextColor : ""}`,
    actions: `w-[80px] min-w-[80px] text-center ${isHeader ? headerTextColor : ""}`,
  };
  return styles[columnId] || "";
};

export const DataTable = ({ columns, data }: DataTableProps) => {
  //Aca el motor sabe con que modelo de datos trabaja
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    // 🚀 1. Agregamos 'w-full overflow-x-auto' para permitir el scroll horizontal sin romper el layout mobile
    <div className="w-full overflow-x-auto rounded-md border border-slate-200 bg-white">
      {/* Añadimos 'min-w-full table-fixed' para que respete los anchos mínimos en mobile */}
      <Table className="w-full table-fixed min-w-[500px] md:min-w-[950px]">
        {/* Cabeceras de Columna */}
        <TableHeader className="bg-(--bg-label)">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  // 🚀 2. Reemplazamos el .meta por tu función getColumnStyles
                  className={getColumnStyles(header.id, true)}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        {/* Celdas de Contenido */}
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    // 🚀 3. Le aplicamos la función también a las celdas de datos
                    className={getColumnStyles(cell.column.id)}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No hay materiales registrados.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
