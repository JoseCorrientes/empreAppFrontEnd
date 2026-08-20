import { apiClient } from "@/lib/api";
import type {
  CreateMaterialInput,
  ChangeStatusResponse,
} from "../interfaces/material.interface";
import type {
  MaterialAllResponse,
  Material,
  DeleteMaterialInput,
  DeleteMaterialInput as SetFrontPageImageInput,
} from "../interfaces/material.interface";

export const materialServices = {
  getMaterialAll: async (): Promise<Material[]> => {
    const response = await apiClient.get<MaterialAllResponse>("/materials");
    return response.data.data;
  },

  toggleMaterialActive: async (id: string) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.put<ChangeStatusResponse>(
      `/materials/${id}/toggle-status`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  uploadMaterialImages: async (id: string, files: File[]) => {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images", file);
    });

    const token = localStorage.getItem("EmpreAppToken");
    const response = await apiClient.put(`/materials/${id}/images`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  createMaterial: async (data: CreateMaterialInput) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.post("/materials/", data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  },

  deleteMaterialImage: async ({ id, imageId }: DeleteMaterialInput) => {
    const token = localStorage.getItem("EmpreAppToken");
    const response = await apiClient.delete(
      `/materials/${id}/image/${imageId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },
  setFrontPageImage: async ({ id, imageId }: SetFrontPageImageInput) => {
    const token = localStorage.getItem("EmpreAppToken");
    const response = await apiClient.put(
      `/materials/${id}/imageFrontPage/${imageId}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },
};
