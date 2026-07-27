import { apiClient } from "@/lib/api";
import {
  type ChangeStatusResponse,
  type CreateMaterialInput,
} from "../interfaces/material.interface";
import type {
  MaterialAllResponse,
  Material,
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

    console.log({ response });

    return response.data;
  },

  uploadMaterialImages: async (id: string, files: File[]) => {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images", file);
    });

    const token = localStorage.getItem("EmpreAppToken");
    console.log({ token });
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
};
