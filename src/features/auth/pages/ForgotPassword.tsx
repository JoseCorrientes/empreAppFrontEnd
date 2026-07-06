import { useForm } from "react-hook-form";
import { type ForgetPasswordInput } from "../interfaces/auth.interface";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router";
import { useForgotPassword } from "../hooks/useAuthMutation";
import { useEffect, useState } from "react";

export const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<ForgetPasswordInput>();

  const navigate = useNavigate();
  const { error, isPending, isError, mutate } = useForgotPassword();
  const [isSuccessRoute, setIsSuccessRoute] = useState(false);

  const onSubmit = (data: ForgetPasswordInput) => {
    console.log("email ingresado: ", data.email);
    mutate(data, {
      onSuccess: () => {
        setIsSuccessRoute(true);
        reset();

        setTimeout(() => {
          navigate("/auth");
        }, 4000);
      },
    });
  };

  useEffect(() => {
    if (isError) {
      const timer = setTimeout(() => {
        reset();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isError, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 p-6 w-full max-w-sm bg-(--bg-label) rounded-xl shadow-md"
    >
      <h2 className="text-2xl font-bold text-center text-(--title-app) mb-4">
        EmpreApp
      </h2>
      <p className="text-lg text-center text-(--title-card) mb-6">
        - Recuperar Contraseña -
      </p>

      {/* Alerta Error Global si falla el backend (Controlado temporalmente) */}
      {isError && (
        <p className="text-sm p-2 text-center rounded bg-red-100/50 text-(--error-msg) font-medium">
          {error?.response?.data.message || "Error al conectar con el Servidor"}
        </p>
      )}
      {/* 🚀 NUEVA: Alerta de Éxito Global si la mutación fue aprobada */}
      {isSuccessRoute && (
        <p className="text-sm p-2 text-center rounded bg-emerald-100/70 text-emerald-700 font-medium animate-pulse">
          ¡Enlace Enviado! Revisa tu Correo Electrónico...
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="text-left text-gray-700 font-medium">
          Correo Electrónico
        </Label>
        <Input
          id="email"
          autoComplete="email"
          placeholder="Ingrese su Email"
          type="email"
          className="bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
          {...register("email", {
            required: "El @mail es Obligatorio",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "El formato del @mail no es Válido",
            },
          })}
        />
        {errors.email && (
          <p className="text-sm mt-1 text-(--error-msg)">
            {String(errors.email.message)}
          </p>
        )}
      </div>
      {/* Enlace para volver al Login si el usuario se arrepiente */}
      <div className="text-right mt-1.5 w-full">
        <Link to="/auth/login" className="text-xs font-medium text-(--msg)">
          Volver al Login
        </Link>
      </div>
      {/* Botón de Enviar */}
      <Button
        type="submit"
        disabled={!isValid || isPending || isSuccessRoute}
        className="w-full bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press) mt-2"
      >
        {isPending ? "Enviando..." : "Enviar Enlace"}
      </Button>
    </form>
  );
};
