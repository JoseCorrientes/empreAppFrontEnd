export interface Subcategory {
  name: string;
  active?: boolean;
  _id: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  _id: string;
  name: string;
  active?: boolean;
  subcategories?: Subcategory[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryAPIAllResponse {
  success: boolean;
  message: string;
  data?: Category[];
  countCategories?: number;
  countSubcategories?: number;
}

export interface CategoryApiSimpleResponse {
  success: boolean;
  message: string;
  data?: Category[];
}

export interface CreateCategoryInput {
  name: string;
  subcategories?: { name: string }[];
}

export interface AddSubcategoryInput {
  categoryId: string;
  subcategoryName: string;
}

export interface UpdateCategoryInput {
  categoryId: string;
  newName: string;
}

export interface UpdateSubcategoryInput {
  categoryId: string;
  subcategoryId: string;
  newName: string;
}
