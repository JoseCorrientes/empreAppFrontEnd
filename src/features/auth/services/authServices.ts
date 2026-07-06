const API_URL = `${import.meta.env.VITE_API_URL}/auth`;
import axios from "axios";
import {
  type LoginFormInputs,
  type RegisterFormInput,
  type AuthResponse,
  type AuthRegisterResponse,
  type BaseApiResponse,
  type ResetPasswordInput,
  type ForgetPasswordInput,
} from "../interfaces/auth.interface";

export const authService = {
  //Funcion de Login de Usuario
  // @param formData { email, password }
  login: async (formData: LoginFormInputs): Promise<AuthResponse> => {
    const response = await axios.post<AuthResponse>(
      `${API_URL}/login`,
      formData,
    );
    return response.data;
  },

  //Funcion de Registro de Usuario
  //@parama registerFormData { name,email,password , role}
  register: async (
    registerFormData: RegisterFormInput,
  ): Promise<AuthRegisterResponse> => {
    const response = await axios.post<AuthRegisterResponse>(
      `${API_URL}/register`,
      registerFormData,
    );
    return response.data;
  },

  //Funcion de Reseteo de Contraseña
  //@param resetPasswordInput {token, password}
  resetPassword: async (
    resetData: ResetPasswordInput,
  ): Promise<BaseApiResponse> => {
    const response = await axios.post(`${API_URL}/reset-password`, resetData);
    return response.data;
  },

  //@params formData: {email: string}
  forgetPassword: async (
    formData: ForgetPasswordInput,
  ): Promise<BaseApiResponse> => {
    const response = await axios.post<BaseApiResponse>(
      `${API_URL}/forgot-password`,
      formData,
    );
    return response.data;
  },
};
