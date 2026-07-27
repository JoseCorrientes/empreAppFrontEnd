import { type Image } from "../../../features/admin/material/interfaces/material.interface";

export interface ImageGalleryModalProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  images: Image[];
  isAdmin: boolean;
  // funciones callback de administrador
  onDeleteImage?: (imageId: string) => void;
  onSetFrontImage?: (imageId: string) => void;
  onUploadMore?: (files: File[]) => void;
}
export const ImageGalleryModal = () => {
  return <div>ImageGalleryModal</div>;
};
