//import { MOCK_MATERIALS } from "@/mocks/materials.mock";
import { getColumns } from "../components/Columns";
import { useMemo, useState } from "react";
import { DataTable } from "../components/DataTable";
import {
  useCreateMaterial,
  useGetMaterialAll,
  useUploadMaterialImages,
} from "../hooks/useMaterial";
import { ImageUploaderModal } from "@/components/shared/ImageUploaderModal";
import {
  type CreateMaterialInput,
  type Material,
} from "../interfaces/material.interface";
import { CreateMaterialModal } from "../components/CreateMaterialModal";
import { Button } from "@/components/ui/button";

export const MaterialsPage = () => {
  const { isPending, mutate: uploadImages } = useUploadMaterialImages();
  const { isPending: isCreating, mutate: createMaterial } = useCreateMaterial();

  //guardo que Material se cliequeo (si se cliqueo alguno)
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(
    null,
  );
  //guardo si el modal de carga de imagenes esta abierto o no
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  //guardo si el modal de creacion de materiales esta abierto o no
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  //se ejecuta esta funcion cuando cliqueas en la comuna imagenes
  const handleImageClick = (material: Material) => {
    setSelectedMaterial(material);

    const hasImages = material.images && material.images.length > 0;

    if (!hasImages) {
      //si dice sin fotos abrimos el modal de carga de imagenes
      setIsUploaderOpen(true);
    } else {
      //si ya tiene fotos por ahora abrimos alert, luego abriremos modal de modificacion
      alert(`Abriendo Galeria de fotos de ${material.name}`);
    }
  };
  //Generamos las columnas pasandole nuestra funcion handlerImageClick
  const columns = useMemo(() => {
    return getColumns(handleImageClick);
  }, []);

  const { data: materials, isLoading, isError } = useGetMaterialAll();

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
    </div>
  );
};
