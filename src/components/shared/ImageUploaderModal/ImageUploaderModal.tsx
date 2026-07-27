import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState, type ReactNode } from "react";

interface ImageUploaderModalProps {
  title: ReactNode;
  isOpen?: boolean; //le decis si se abre o no el modal
  onClose?: () => void; //opcional para cerrar desde afuera
  onUpload: (files: File[]) => void; //funcion que realiza la subida
  isUploading: boolean; // para saber si deshabilitar el funcion y poner un spinner de carga
  children?: ReactNode; //el boton que lo abre desde la tabla
}

export const ImageUploaderModal = ({
  title,
  isOpen,
  onClose,
  onUpload,
  isUploading,
  children,
}: ImageUploaderModalProps) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      //primero convertimos la filelist del navegador en un array
      const filesArray = Array.from(e.target.files);
      setSelectedFiles(filesArray);
    }
  };

  const handleSubmit = () => {
    if (selectedFiles.length > 0) {
      onUpload(selectedFiles);
      setSelectedFiles([]);
    }
  };

  return (
    <Dialog
      open={isOpen}
      //vemos que hacer si se cierra el modal
      onOpenChange={(open) => {
        if (!open) {
          setSelectedFiles([]);
          onClose?.();
        }
      }}
    >
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}

      <DialogContent className="sm:max-w-[425px] bg-(--bg-label) shadow-md p-6">
        <DialogHeader>
          <DialogTitle className="text-center text-lg text-(--title-card)">
            {title}
          </DialogTitle>
        </DialogHeader>

        {/* A continuacion el formulario de carga */}
        <div className="grid gap-4 py-2">
          {/* Input de archivos */}
          <div className="w-full min-w-0 overflow-x-hidden">
            {/* Input invisible oculto */}
            <input
              id="file-upload"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFilesChange}
              disabled={isUploading}
              className="hidden"
            />

            {/* Utilizo una Etiqueta (Label) que dispara el selector al hacer clic */}
            <label
              htmlFor="file-upload"
              className={`flex flex-col items-center justify-center w-full p-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                isUploading
                  ? "opacity-50 cursor-not-allowed bg-muted"
                  : "border-muted-foreground/25 hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              <div className="flex flex-col items-center justify-center text-center gap-1">
                <span className="text-sm font-medium text-gray-700">
                  📷 Seleccionar imágenes
                </span>
                <span className="text-xs text-muted-foreground">
                  Cliquea una o varias imágenes.
                </span>
              </div>
            </label>
          </div>

          {/* Lista simple para mostrar los nombres de las imágenes elegidas */}
          {selectedFiles.length > 0 && (
            <div className="flex flex-col justify-center items-center w-full min-w-0 text-xs text-muted-foreground max-h-32 overflow-y-auto space-y-1 rounded border p-2 bg-slate-50/50">
              <p className="font-semibold text-foreground mb-2">
                Archivos Seleccionados ( {selectedFiles.length} ):
              </p>
              <ul className="text-center list-disc list-inside space-y-0.5 w-full min-w-0">
                {selectedFiles.map((file, index) => (
                  <li key={index} className="truncate block w-full min-w-0">
                    {file.name}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Botón para procesar la subida */}
          <div className="flex flex-col sm:flex-row sm:justify-end font-bold gap-2 pt-2 w-full">
            <Button
              className="text-sm font-semibold border-0 rounded-md px-4 py-4 text-(--name-button) bg-(--bg-button) hover:bg-(--bg-button-press) cursor-pointer"
              onClick={handleSubmit}
              disabled={selectedFiles.length === 0 || isUploading}
              //   disabled={selectedFiles.length === 0 || isUploading}
            >
              {isUploading ? "Subiendo..." : "Subir imágenes"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
