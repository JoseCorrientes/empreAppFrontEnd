import { apiClient } from "@/lib/api";
import type {
  CreateCategoryInput,
  CategoryAPIAllResponse,
  CategoryApiSimpleResponse,
} from "../interfaces/category.interface";

export const categoryService = {
  getCategories: async () => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.get<CategoryAPIAllResponse>(
      `/categories`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  searchCategory: async (q: string) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.get<CategoryAPIAllResponse>(
      `/categories/search?q=${q}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data;
  },

  createCategory: async ({ name, subcategories }: CreateCategoryInput) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.post<CategoryApiSimpleResponse>(
      `/categories`,
      { name, subcategories },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  deleteCategory: async (categoryId: string) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.delete<CategoryApiSimpleResponse>(
      `/categories/${categoryId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  deleteSubcategory: async (categoryId: string, subcategoryId: string) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.delete<CategoryApiSimpleResponse>(
      `/categories/${categoryId}/subcategories/${subcategoryId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  addSubcategory: async (categoryId: string, subcategoryName: string) => {
    const token = localStorage.getItem("EmpreAppToken");
    const response = await apiClient.post<CategoryApiSimpleResponse>(
      `/categories/${categoryId}`,
      {
        subcategoryName,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  updateCategory: async (categoryId: string, categoryName: string) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.put<CategoryApiSimpleResponse>(
      `/categories/${categoryId}`,
      {
        newName: categoryName,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },

  updateSubcategory: async (
    categoryId: string,
    subcategoryId: string,
    newName: string,
  ) => {
    const token = localStorage.getItem("EmpreAppToken");

    const response = await apiClient.put<CategoryApiSimpleResponse>(
      `/categories/${categoryId}/subcategories/${subcategoryId}`,
      {
        newName,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response.data;
  },
};
