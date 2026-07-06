import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

import { useForm } from "react-hook-form";
import { useLoginMutation } from "../hooks/useAuthMutation";
import { type LoginFormInputs } from "../interfaces/auth.interface";
import { Link } from "react-router";

export const LoginPage = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<LoginFormInputs>();

  const { isPending, mutate, isError, error, reset } = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data: LoginFormInputs) => {
    mutate(data, {
      onError: (error) => {
        if (error.response?.status === 401 || error.response?.status === 400)
          setValue("password", "");
      },
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      reset();
    }, 4000);

    return () => clearTimeout(timer);
  }, [isError, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col  gap-4 p-6 w-full max-w-sm bg-(--bg-label) rounded-xl shadow-md"
    >
      <h2 className="text-2xl font-bold text-center text-(--title-app) mb-4">
        EmpreApp
      </h2>
      <p className="text-lg text-center text-(--title-card) mb-8">- Login -</p>

      {/* Alerta Error Global si falla el backend */}

      {isError && (
        <p className="text-sm p-2 text-center rounded bg-red-100/50 text-(--error-msg) font-medium">
          {error?.response?.data?.message ||
            "Error al conectar con el Servidor"}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <Label className="text-left text-gray-700 font-medium" htmlFor="email">
          Correo Electrónico
        </Label>
        <Input
          autoComplete="username"
          id="email"
          placeholder="Ingrese su Email"
          type="email"
          className="bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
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

      <div className="flex flex-col gap-1.5">
        <Label
          className="block text-left text-gray-700 font-medium"
          htmlFor="password"
        >
          Contraseña
        </Label>
        <div className="relative w-full">
          <Input
            autoComplete="current-password"
            id="password"
            placeholder="Ingrese su Password"
            type={showPassword ? "text" : "password"}
            className="w-full pr-10 bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
            {...register("password", {
              required: "El password es Obligatorio",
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
      <div className="text-right mt-1.5 w-full">
        <Link
          to="/auth/forgot-password"
          className="text-xs font-medium text-(--msg)"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>
      <Button
        type="submit"
        disabled={isPending || !isValid}
        className="w-full bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press)"
      >
        {isPending ? "Ingresando..." : "Ingresar"}
      </Button>
    </form>
  );
};
