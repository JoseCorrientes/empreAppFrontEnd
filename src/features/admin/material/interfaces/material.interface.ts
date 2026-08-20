export interface Material {
  _id: string; // id de mongoose
  name: string;
  quantity: number;
  unit: "unidad" | "gramo" | "libro" | "hora";
  costPerUnit: number;
  active: boolean;
  images?: Image[];
  createdAt: string;
  updatedAt: string;
}

export interface MaterialSingleResponse {
  success: boolean;
  data: Material;
}

export interface MaterialAllResponse {
  success: boolean;
  data: Material[];
}

export interface BackendErrorResponse {
  message: string;
}

export interface ChangeStatusResponse {
  success: boolean;
  message: string;
  data: Material;
}

export interface CreateMaterialInput {
  name: string;
  quantity: number | "";
  unit: "unidad" | "gramo" | "litro" | "hora";
  costPerUnit: number | "";
  active?: boolean;
}

export interface DeleteMaterialInput {
  id: string;
  imageId: string;
}
export interface Image {
  _id: string; //id que viene de Mongoose
  id: string; //id publica de Cloudinary
  url: string;
  isFrontPage: boolean;
  alt?: string;
}
