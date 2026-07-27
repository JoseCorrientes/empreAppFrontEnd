import { AxiosError } from "axios";
import { materialServices } from "../services/materialServices";
import { type CreateMaterialInput } from "../interfaces/material.interface";
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type {
  BackendErrorResponse,
  ChangeStatusResponse as MaterialCreateResponse,
  ChangeStatusResponse as MaterialUploadImagesResponse,
} from "../interfaces/material.interface";
import { toast } from "sonner";

export const useGetMaterialAll = () => {
  return useQuery({
    queryKey: ["materials"],
    queryFn: materialServices.getMaterialAll,
    staleTime: 1000 * 60 * 5, //5 minutos
  });
};

export const useToggleMaterialStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => materialServices.toggleMaterialActive(id),
    onSuccess: (data) => {
      console.log("backend dice: ", data.message);
      queryClient.invalidateQueries({ queryKey: ["materials"] });
    },

    onError: (error: AxiosError<BackendErrorResponse>) => {
      console.log("hubo un error al cambiar el estado:", error);
    },
  });
};

export const useUploadMaterialImages = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, files }: { id: string; files: File[] }) =>
      materialServices.uploadMaterialImages(id, files),

    onSuccess: (data: MaterialUploadImagesResponse) => {
      toast.success(data.message || "Imágenes cargadas con éxito");
      queryClient.invalidateQueries({
        queryKey: ["materials"],
      });
    },

    onError: (error: AxiosError<BackendErrorResponse>) => {
      const errorMessage =
        error.response?.data?.message || "Ocurrio un error inesperado";
      toast.error(errorMessage);
    },
  });
};
export const useCreateMaterial = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMaterialInput) =>
      materialServices.createMaterial(data),

    onSuccess: (data: MaterialCreateResponse) => {
      toast.success(data.message || "Material creado con éxito");
      queryClient.invalidateQueries({
        queryKey: ["materials"],
      });
    },
    onError: (error: AxiosError<BackendErrorResponse>) => {
      const errorMessage =
        error.response?.data.message ||
        "Ocurrio un error inesperado en el servidor";
      toast.error(errorMessage);
    },
  });
};
