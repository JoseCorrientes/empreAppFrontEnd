import { type RouteObject } from "react-router";
import { ProductPage } from "@/features/product/pages/ProductPage";

export const productsRoutes: RouteObject[] = [
  {
    path: "",
    element: <ProductPage />,
  },
];
