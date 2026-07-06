import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/authServices";
import { type BackendErrorResponse } from "../interfaces/auth.interface";
import { AxiosError } from "axios";
import { useNavigate } from "react-router";

export const useLoginMutation = () => {
  const navigate = useNavigate();

  //Tanstack Query infiere automaticamente que:
  // - La data que recibe 'mutate' LoginFormInputs
  // - La data que devuelve en 'onSuccess' es AuthResponse

  return useMutation({
    mutationFn: authService.login,
    retry: 0,
    onSuccess: (data) => {
      console.log(`login Exitoso `, data);
      localStorage.setItem("EmpreAppToken", data.token);
      if (data?.user)
        localStorage.setItem("EmpreAppUser", JSON.stringify(data.user));
      navigate("/dashboard");
    },
    onError: (error: AxiosError<BackendErrorResponse>) => {
      const mensajeError =
        error.response?.data?.message || "Error de Conexion con el servidor";
      console.error("Error en login", mensajeError);
    },
  });
};

export const useRegisterMutation = () => {
  const navigate = useNavigate();
  //Tanstack Query infiere automaticamente que:
  // - La data que recibe 'mutate' RegisterFormInputs
  // - La data que devuelve en 'onSuccess' es AuthRegisterResponse

  return useMutation({
    mutationFn: authService.register,
    retry: 0,
    onSuccess: (data) => {
      console.log({ data });
      navigate("/auth");
    },
    onError: (error: AxiosError<BackendErrorResponse>) => {
      const mensajeError =
        error.response?.data.message || "Error al intentar Register";
      console.log("Error en Register", mensajeError);
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationFn: authService.resetPassword,

    onSuccess: (data) => {
      console.log("exito en el cliente: ", data.message);
    },

    onError: (error: AxiosError<BackendErrorResponse>) => {
      const errorMessage =
        error.response?.data?.message || "Error al cambiar la contraseña";
      console.log(`Error en el cliente: ${errorMessage}`);
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: authService.forgetPassword,
    onSuccess: (data) => {
      console.log(`Email de Recuperacion enviado con exito: `, data.message);
    },
    onError: (error: AxiosError<BackendErrorResponse>) => {
      const errorMessage =
        error?.response?.data?.message || "Error al procesar la solicitud";
      console.log(`Error en la mutacion del forgot password: ${errorMessage} `);
    },
  });
};
