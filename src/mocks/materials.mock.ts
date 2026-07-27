import { type Material } from "../features/admin/material/interfaces/material.interface";

export const MOCK_MATERIALS: Material[] = [
  {
    _id: "mock-1",
    name: "Resina Epoxi UV",
    quantity: 12,
    unit: "unidad",
    costPerUnit: 8.0,
    active: true,
    createdAt: "2026-07-10T14:32:00.000Z",
    updatedAt: "2026-07-14T15:00:00.000Z",
    images: [
      {
        _id: "img-1",
        id: "EmpreApp_materials_images/resina_uv",
        // Usamos una imagen de prueba de internet para el mock
        url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=300&q=80",
        isFrontPage: true,
        alt: "Frasco de Resina Epoxi UV",
      },
      {
        _id: "img-2",
        id: "EmpreApp_materials_images/resina_uv_uso",
        url: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=300&q=80",
        isFrontPage: false,
        alt: "Resina aplicada bajo lámpara UV",
      },
    ],
  },
  {
    _id: "mock-2",
    name: "Hilo de Color Rojo",
    quantity: 150,
    unit: "gramo",
    costPerUnit: 2.5,
    active: true,
    createdAt: "2026-06-15T09:00:00.000Z",
    updatedAt: "2026-06-15T09:00:00.000Z",
    images: [], // Este material no tiene fotos
  },
  {
    _id: "mock-3",
    name: "Mano de Obra Especializada",
    quantity: 40,
    unit: "hora",
    costPerUnit: 15.0,
    active: false, // Inactivo
    createdAt: "2026-05-01T10:15:00.000Z",
    updatedAt: "2026-07-01T18:30:00.000Z",
  },
];
