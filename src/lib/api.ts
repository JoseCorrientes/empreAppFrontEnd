import Axios, { AxiosError } from "axios";
import { toast } from "sonner";

const baseURL = import.meta.env.VITE_API_URL;

export const apiClient = Axios.create({
  baseURL,
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response && error.response.status === 401) {
      console.log("Sesion Caducada");
      toast.error("La Sesion ha Caducado", { id: "session-expired" });
      localStorage.removeItem("EmpreAppToken");
      localStorage.removeItem("EmpreAppUser");
      if (window.location.pathname !== "/admin") window.location.href = "/auth";
    }
    return Promise.reject(error);
  },
);
