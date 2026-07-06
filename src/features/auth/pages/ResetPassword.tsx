import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useResetPassword } from "../hooks/useAuthMutation";
import { type ResetFormInput } from "../interfaces/auth.interface";

export const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const tokenRecived = searchParams.get("token");
  const navigate = useNavigate();

  const { isError, error, isPending, mutate } = useResetPassword();

  const {
    handleSubmit,
    register,
    getValues,
    reset,
    formState: { errors, isValid },
  } = useForm<ResetFormInput>({ mode: "onChange" });

  const onSubmit = (data: ResetFormInput) => {
    const dataToSend = {
      password: data.password,
      token: tokenRecived || "",
    };
    console.log(
      `datos listos para el backend:  password: ${data.password} token: ${tokenRecived}`,
    );
    mutate(dataToSend, {
      onSuccess: () => {
        setIsSuccessRoute(true);
        reset();

        setTimeout(() => {
          navigate("/auth");
        }, 4000);
      },
    });
  };

  const [isSuccessRoute, setIsSuccessRoute] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!tokenRecived || tokenRecived === "") navigate("/auth");
  }, [navigate, tokenRecived]);

  return (
    <div className="p-8 gap-4 flex flex-col rounded-lg shadow-md w-full max-w-md bg-(--bg-label)">
      {/* Título principal consistente con el Login */}
      <h2 className="text-2xl font-bold text-center text-(--title-app) mb-4">
        EmpreApp
      </h2>
      <p className="text-lg text-center text-(--title-card) mb-8">
        - Actualizar Contraseña -
      </p>

      {/* Alerta Error Global si falla el backend */}

      {isError && (
        <p className="text-sm p-2 text-center rounded bg-red-100/50 text-(--error-msg) font-medium">
          {error?.response?.data?.message ||
            "Error al conectar con el Servidor"}
        </p>
      )}

      {/* 🚀 NUEVA: Alerta de Éxito Global si la mutación fue aprobada */}
      {isSuccessRoute && (
        <p className="text-sm p-2 text-center rounded bg-emerald-100/70 text-emerald-700 font-medium animate-pulse">
          ¡Contraseña actualizada con éxito! Redirigiendo al login...
        </p>
      )}

      {/* Contenedor de formulario   */}
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* 1. Campo Contraseña */}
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

        {/* 2. Campo Confirmar Contraseña */}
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
          disabled={!isValid || isPending || isSuccessRoute}
          type="submit"
          className="w-full bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press) mt-2"
        >
          {isPending ? "Actualizando Contraseña" : "Actualizar Contraseña"}
        </Button>
      </form>
    </div>
  );
};
