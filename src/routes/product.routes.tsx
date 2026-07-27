import { ProductPage } from "@/features/product/pages/ProductPage";
import { type RouteObject } from "react-router";

export const productsRoutes: RouteObject[] = [
  {
    path: "",
    element: <ProductPage />,
  },
];
