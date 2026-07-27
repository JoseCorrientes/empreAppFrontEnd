export interface LoginFormInputs {
  email: string;
  password: string;
}
export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name?: string;
  };
}

export interface BaseApiResponse {
  success: boolean;
  message: string;
}

export interface AuthRegisterResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    role: "admin" | "user";
  };
}
export interface RegisterFormInput {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

export interface ResetPasswordInput {
  password: string;
  token: string;
}

export interface ResetFormInput {
  password: string;
  confirmPassword: string;
}

export interface ForgetPasswordInput {
  email: string;
}

export interface BackendErrorResponse {
  message: string;
  code: string;
}
// export interface BackendErrorResponse {
//   message: string;
// }
