import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type RegisterFormInput } from "../interfaces/auth.interface";
import { useRegisterMutation } from "../hooks/useAuthMutation";

export const RegisterPage = () => {
  interface RegisterFormViewInput extends RegisterFormInput {
    confirmPassword: string;
  }

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isValid },
  } = useForm<RegisterFormViewInput>();

  const { isPending, mutate, error, isError, reset } = useRegisterMutation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const onSubmit = (data: RegisterFormInput) => {
    const filterdData = {
      email: data.email,
      name: data.name,
      password: data.password,
      role: data.role,
    };
    mutate(filterdData);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      reset();
    }, 4000);

    return () => clearTimeout(timer);
  }, [isError, reset]);

  return (
    <div className="p-8 gap-4 flex flex-col rounded-lg shadow-md w-full max-w-md bg-(--bg-label)">
      {/* Título principal consistente con el Login */}
      <h2 className="text-2xl font-bold text-center text-(--title-app) mb-4">
        EmpreApp
      </h2>
      <p className="text-lg text-center text-(--title-card) mb-8">
        - Crear Cuenta -
      </p>

      {/* Alerta Error Global si falla el backend */}
      {isError && (
        <p className="text-sm p-2 text-center rounded bg-red-100/50 text-(--error-msg) font-medium">
          {error?.response?.data?.message ||
            "Error al conectar con el Servidor"}
        </p>
      )}

      {/* Contenedor de formulario   */}
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* 1. Campo Nombre */}
        <div>
          <label
            className="block text-sm font-medium text-(--name-field) mb-1"
            htmlFor="nombre"
          >
            Nombre Completo
          </label>
          <Input
            autoComplete="name"
            id="nombre"
            type="text"
            placeholder="Ingrese su Nombre"
            className="bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
            {...register("name", { required: "El nombre es Obligatorio" })}
          />
          {errors.name && (
            <p className="text-sm mt-1 text-(--error-msg)">
              {String(errors.name.message)}
            </p>
          )}
        </div>

        {/* 2. Campo Correo Electrónico */}
        <div>
          <label
            htmlFor="correo"
            className="block text-sm font-medium text-(--name-field) mb-1"
          >
            Correo Electrónico
          </label>
          <Input
            autoComplete="email"
            id="correo"
            className="bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
            type="email"
            placeholder="Ingrese su Email"
            {...register("email", {
              required: "El @mail es Obligatorio",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "El formato del @mail no es Valido",
              },
            })}
          />
          {errors.email && (
            <p className="text-sm mt-1 text-(--error-msg)">
              {String(errors.email.message)}
            </p>
          )}
        </div>

        {/* 3. Campo Rol  */}
        <div>
          <label
            htmlFor="rol"
            className="block text-sm font-medium text-(--name-field) mb-1"
          >
            Rol
          </label>
          <Input
            autoComplete="user"
            id="rol"
            type="text"
            placeholder="Ingrese el Rol: 'user' o 'admin'"
            className="bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
            {...register("role", {
              required: "El rol es Obligatorio",
              validate: (value) =>
                value === "user" ||
                value === "admin" ||
                "Solo se permite 'admin' o 'user'",
            })}
          />
          {errors.role && (
            <p className="text-sm mt-1 text-(--error-msg)">
              {String(errors.role.message)}
            </p>
          )}
        </div>

        {/* 4. Campo Contraseña */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-(--name-field) mb-1"
          >
            Contraseña
          </label>

          <div className="relative w-full">
            <Input
              autoComplete="new-password"
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Ingrese su Password"
              className="bg-(--bg-placeholder) pr-10 w-full placeholder:text-(--text-placeholder)"
              {...register("password", {
                required: "El password es Obligatorio",
                pattern: {
                  value:
                    /^(?=.*[A-Z])(?=.*\d)(?=.*?[!@#$%^&*(),.?":{}|<>])[a-zA-Z0-9!@#$%^&*(),.?":{}|<>]{8}$/,
                  message: "(8 Caracteres). 1 Número, 1 Mayúscula, 1 Especial",
                },
              })}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm mt-1 text-(--error-msg)">
              {String(errors.password.message)}
            </p>
          )}
        </div>

        {/* 5. Campo Confirmar Contraseña */}
        <div>
          <label
            htmlFor="confirm"
            className="block text-sm font-medium text-(--name-field) mb-1"
          >
            Confirmar Contraseña
          </label>
          <div className="relative w-full">
            <Input
              autoComplete="new-password"
              id="confirm"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Repita su Password"
              className="bg-(--bg-placeholder) pr-10 w-full placeholder:text-(--text-placeholder)"
              {...register("confirmPassword", {
                required: "La confirmación es Obligatoria",
                validate: (value) =>
                  value === getValues("password") ||
                  "Los passwords no Coinciden",
              })}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors z-10"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-sm mt-1 text-(--error-msg)">
              {String(errors.confirmPassword?.message)}
            </p>
          )}
        </div>

        {/* Botón de acción principal , lo hago condicional si esta pendiente*/}
        <Button
          disabled={isPending || !isValid}
          type="submit"
          className="w-full bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press) mt-2"
        >
          {isPending ? "Registrando..." : "Registrarse"}
        </Button>
      </form>
    </div>
  );
};
