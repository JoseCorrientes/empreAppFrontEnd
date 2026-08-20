//import { MOCK_MATERIALS } from "@/mocks/materials.mock";
import { getColumns } from "../components/Columns";
import { useMemo, useState } from "react";
import { DataTable } from "../components/DataTable";
import {
  useCreateMaterial,
  useDeleteMaterialImage,
  useGetMaterialAll,
  useSetFrontPageImage,
  useUploadMaterialImages,
} from "../hooks/useMaterial";
import { ImageUploaderModal } from "@/components/shared/ImageUploaderModal";
import { ImageGalleryModal } from "@/components/shared/ImageGalleryModal/ImageGalleryModal";
import { CreateMaterialModal } from "../components/CreateMaterialModal";
import {
  type CreateMaterialInput,
  type Material,
} from "../interfaces/material.interface";
import { Button } from "@/components/ui/button";

export const MaterialsPage = () => {
  const { isPending, mutate: uploadImages } = useUploadMaterialImages();
  const { isPending: isCreating, mutate: createMaterial } = useCreateMaterial();
  const { mutate: deleteImage } = useDeleteMaterialImage();
  const { mutate: setFrontPageImage } = useSetFrontPageImage();

  //guardo que Material se cliequeo (si se cliqueo alguno)
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null,
  );
  //guardo si el modal de carga de imagenes esta abierto o no
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  //Guardo si el modal de galeria de imagenes esta abierto o no
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  //guardo si el modal de creacion de materiales esta abierto o no
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { data: materials, isLoading, isError } = useGetMaterialAll();

  // Mantener selectedMaterial sincronizado con la lista de React Query cuando subís/borrás fotos
  const currentMaterial = useMemo(() => {
    if (!selectedMaterial || !materials) return selectedMaterial;
    return (
      materials.find((m) => m._id === selectedMaterial._id) || selectedMaterial
    );
  }, [materials, selectedMaterial]);

  //se ejecuta esta funcion cuando cliqueas en la comuna imagenes
  const handleImageClick = (material: Material) => {
    setSelectedMaterial(material);

    const hasImages = material.images && material.images.length > 0;

    if (!hasImages) {
      //si dice sin fotos abrimos el modal de carga de imagenes
      setIsUploaderOpen(true);
    } else {
      //si tiene fotos abrimos el modal Galeria de imagenes
      setIsGalleryOpen(true);
    }
  };
  //Generamos las columnas pasandole nuestra funcion handlerImageClick
  const columns = useMemo(() => {
    return getColumns(handleImageClick);
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center">
        <p className="text-muted-foreground animate-pulse">
          Cargando Materiales...
        </p>
      </div>
    );
  }
  if (isError)
    return (
      <div className="flex h-40 items-center justify-center">
        <p className="text-destructive ">Error en la Carga de Materiales...</p>
      </div>
    );

  const handleCreateMaterial = (formData: CreateMaterialInput) => {
    createMaterial(formData, {
      onSuccess: () => {
        setIsCreateModalOpen(false);
      },
    });
  };

  // Callback para subir imágenes adicionales desde la galería
  const handleUploadMoreFromGallery = (files: File[]) => {
    if (!currentMaterial?._id) return;

    uploadImages(
      { id: currentMaterial._id, files },
      {
        onSuccess: () => {
          // React Query re-evalúa "materials", lo que actualiza "currentMaterial" automáticamente
        },
      },
    );
  };

  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-5">
        <h1 className="text-lg  mb-5 text-(--title-card)">- Materiales -</h1>

        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="text-sm font-semibold border-0 rounded-md px-4 py-2 text-(--name-button) bg-(--bg-button) hover:bg-(--bg-button-press) cursor-pointer"
        >
          + Nuevo Material
        </Button>
      </div>
      <DataTable columns={columns} data={materials || []} />
      {/* 2. Colocamos nuestro Modal de Carga de Imágenes */}
      <ImageUploaderModal
        title={
          <div>
            <span className="block">
              {selectedMaterial?.name ? "- Imágenes -" : ""}
            </span>
            <span>{selectedMaterial?.name || ""}</span>
          </div>
        }
        isOpen={isUploaderOpen}
        onClose={() => {
          setIsUploaderOpen(false);
          setSelectedMaterial(null);
        }}
        onUpload={(files) => {
          if (!selectedMaterial || selectedMaterial._id === "") return;

          //   console.log("Archivos a subir:", files);
          //   console.log("Material seleccionado:", selectedMaterial?.name);
          uploadImages(
            { id: selectedMaterial._id || "", files },
            {
              onSuccess: () => {
                // 2.º parámetro: lo que pasa cuando el backend responde 200 OK
                setIsUploaderOpen(false);
                setSelectedMaterial(null);
              },
            },
          );
        }}
        isUploading={isPending}
      />
      {/* Colocamos el modal de crear materiales nuevos */}
      {/* Modal 2: Creación de Material */}
      <CreateMaterialModal
        title="- Nuevo Material -"
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateMaterial}
        isSubmitting={isCreating}
      />

      {/* Colocamos el modal de mostrar la galeria de imagenes */}
      {/* Modal 3: Galeria de Imagenes */}
      <ImageGalleryModal
        title={`- ${currentMaterial?.name || ""} - `}
        isOpen={isGalleryOpen}
        onClose={() => {
          setSelectedMaterial(null);
          setIsGalleryOpen(false);
        }}
        images={currentMaterial?.images || []}
        isAdmin={true}
        onUploadMore={handleUploadMoreFromGallery}
        onDeleteImage={(imageId) => {
          deleteImage({
            id: currentMaterial?._id || "",
            imageId: imageId || "",
          });
        }}
        onSetFrontImage={(imageId) => {
          console.log("marcar portada con id:", imageId);
          if (!currentMaterial?._id || currentMaterial._id === "") return;
          setFrontPageImage({
            id: currentMaterial._id,
            imageId,
          });
        }}
      />
    </div>
  );
};
