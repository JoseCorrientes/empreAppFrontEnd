import { useRef, useState } from "react";
import { type Image } from "../../../features/admin/material/interfaces/material.interface";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
export interface ImageGalleryModalProps {
  title?: string;
  isOpen: boolean;
  onClose: () => void;
  images?: Image[];
  isAdmin?: boolean;
  onDeleteImage?: (imageId: string) => void;
  onSetFrontImage?: (imageId: string) => void;
  onUploadMore?: (files: File[]) => void;
}

export const ImageGalleryModal = ({
  title = "- Galería -",
  isOpen,
  onClose,
  images = [],
  isAdmin = true,
  onDeleteImage,
  onSetFrontImage,
  onUploadMore,
}: ImageGalleryModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  if (images.length === 0) return null;
  const currentImage = images[currentIndex] || images[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const imagesFree = 5 - images.length;
    //archivos que vienen del input (las nuevas imagenes que se quieren cargar)
    const newFiles = Array.from(e.target.files || []);
    //archivos que ya existen en la base de datos (para comparar los nombres en ALT)
    const existingFilesName = images.map((file) =>
      (file.alt || "").toLowerCase(),
    );
    //archivos NUEVOS que se pueden cargar porque no estan en la Base de Datos
    const newFilesFiltered = newFiles.filter(
      (file) => !existingFilesName.includes(file.name.toLowerCase()),
    );

    //archivos NUEVOS que se terminan cargando en funcion del espacio disponible para nuevas imagenes
    const finalFiles = newFilesFiltered.slice(0, imagesFree);

    //mensajes en caso de imagenes duplicadas o cantidad mayor al cupo de 5
    const hasDuplicated = newFilesFiltered.length < newFiles.length;
    const wasCutByLimit = finalFiles.length < newFilesFiltered.length;

    //mensajes para tostar en base a la existencia o no de las nuevas imagenes en la DB
    if (hasDuplicated && wasCutByLimit) {
      toast.warning(
        "Se omitieron Imagenes Duplicadas y otras por Superar el limite de 5",
      );
    } else if (hasDuplicated) {
      toast.warning("Se omitieron Imagenes Duplicadas");
    } else if (wasCutByLimit) {
      toast.warning("Se omitieron Imagenes por superar el limite de 5");
    }

    if (onUploadMore && finalFiles.length > 0) {
      onUploadMore(finalFiles);
    }
    e.target.value = "";
  };

  const handleTriggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleDelete = () => {
    if (!onDeleteImage || !currentImage._id) return;

    // Ejecuto la accion delete de quien llamo
    onDeleteImage(currentImage._id);
    console.log("se borrara la imagen ", images[currentIndex]._id);

    // Controlar que pasa con los indices y el modal
    // Si la imagen era una sola
    if (images.length === 1) {
      setCurrentIndex(0);
      onClose();
      return;
    }
    // Si no era la unica foto
    // Si es la ultima de la lista
    //El math.max asegura que nunca quede un indice negativo
    if (currentIndex === images.length - 1)
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    // Si no es la ultima sino cualquiera del medio
    // no hago nada ya que se acomodara sola cuando relee las images
  };

  const handleSetFrontImage = () => {
    if (!onSetFrontImage || !currentImage._id || currentImage.isFrontPage)
      return;
    console.log("se activa como front");
    onSetFrontImage(currentImage._id);
  };

  const handleNext = () => {
    if (currentIndex === images.length - 1) {
      setCurrentIndex(0);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrevious = () => {
    if (currentIndex === 0) {
      setCurrentIndex(images.length - 1);
      return;
    }
    setCurrentIndex((prev) => prev - 1);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          setCurrentIndex(0);
          onClose();
        }
      }}
    >
      <DialogContent className="w-[95vw] sm:max-w-[700px] bg-(--bg-label) shadow-md p-2 sm:p-6 rounded-xl">
        <DialogHeader className="pt-2 sm:pt-0">
          <DialogTitle className="text-center text-base sm:text-lg text-(--title-card)">
            {title}
          </DialogTitle>
        </DialogHeader>

        {/* Visor de Imágenes */}
        <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 py-1 sm:py-4 w-full overflow-hidden">
          <p className="text-[11px] sm:text-xs text-muted-foreground">
            Imagen {currentIndex + 1} de {images.length}
          </p>

          {/* Fila de botones de Admin */}
          {isAdmin && (
            <div className="flex flex-row gap-4 red-500">
              <Button onClick={handleDelete} className="cursor-pointer">
                <Trash2 />
              </Button>
              <Button
                className={`cursor-pointer bg-yellow-500 disabled:bg-gray-300`}
                disabled={images[currentIndex].isFrontPage}
                onClick={handleSetFrontImage}
              >
                <Star />
              </Button>
              <input
                type="file"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
                multiple
                accept="images/*"
              />
              <Button
                disabled={images.length === 5}
                onClick={handleTriggerUpload}
                className="cursor-pointer disabled:bg-gray-300"
              >
                <ImagePlus />
              </Button>
            </div>
          )}

          {/* FILA PRINCIPAL: Imagen + Botones Flotantes en Mobile / Estáticos en PC */}
          <div className="relative w-full flex items-center justify-center">
            {images.length > 1 && (
              <Button
                className="bg-(--bg-button-modal) p-1 sm:p-2.5 flex-shrink-0 absolute -left-1 sm:left-1 top-1/2 -translate-y-1/2 z-20 sm:static sm:translate-y-0 shadow-md"
                onClick={handlePrevious}
              >
                <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
              </Button>
            )}

            {/* Contenedor de Imagen Principal */}
            <div className="relative max-h-[45vh] sm:max-h-[50vh] w-full flex items-center justify-center overflow-hidden rounded-lg bg-black/5 p-1 sm:p-2">
              <img
                src={currentImage.url}
                alt={currentImage.alt || "Imagen de material"}
                className="relative max-h-[35vh] sm:max-h-[40vh] w-auto max-w-full object-contain rounded-md"
              />
              <span
                className={`absolute top-2 right-2  ${currentImage.isFrontPage ? "bg-yellow-500" : "bg-gray-200 text-gray-400"} text-black p-0.5 rounded-full text-[8px]`}
              >
                <Star size={30} />
              </span>
            </div>

            {images.length > 1 && (
              <Button
                className="bg-(--bg-button-modal) p-1 sm:p-2.5 flex-shrink-0 absolute -right-1 sm:right-1 top-1/2 -translate-y-1/2 z-20 sm:static sm:translate-y-0 shadow-md"
                onClick={handleNext}
              >
                <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
              </Button>
            )}
          </div>

          {/* FILA SECUNDARIA: Miniaturas con scroll y aspecto cuadrado estricto */}
          <div className="w-full max-w-full overflow-x-auto py-1 px-1">
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 m-auto w-max min-w-full">
              {images.map((img, index) => (
                <button
                  key={img._id || index}
                  onClick={() => setCurrentIndex(index)}
                  className={`relative h-10 w-10 sm:h-14 sm:w-14 aspect-square flex-shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                    index === currentIndex
                      ? "border-primary opacity-100 scale-105"
                      : "border-transparent opacity-60 hover:opacity-100"
                  } cursor-pointer`}
                >
                  {/* Ejemplo en el map de miniaturas */}
                  {img.isFrontPage && (
                    <span className="absolute top-0.5 right-0.5 bg-yellow-500 text-black p-0.5 rounded-full text-[8px]">
                      <Star size={10} />
                    </span>
                  )}
                  <img
                    src={img.url}
                    alt={img.alt || `Thumbnail ${index + 1}`}
                    className="relative h-full w-full object-cover rounded-[3px]"
                  ></img>
                </button>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
