import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

import { useForm } from "react-hook-form";
import { useLoginMutation } from "../hooks/useAuthMutation";
import { type LoginFormInputs } from "../interfaces/auth.interface";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export const LoginPage = () => {
  const { t } = useTranslation();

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

  const errorCode = error?.response?.data?.code;
  console.log({ errorCode });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col  gap-4 p-6 w-full max-w-sm bg-(--bg-label) shadow-md"
    >
      <h2 className="text-2xl font-bold text-center text-(--title-app) mb-4">
        {t("common.appTitle")}
      </h2>
      <p className="text-lg text-center text-(--title-card) mb-8">
        {t("loginPage.title")}
      </p>

      {/* Alerta Error Global si falla el backend */}
      {isError && (
        <p className="text-sm p-2 text-center rounded bg-red-100/50 text-(--error-msg) font-medium">
          {errorCode ? t(`apiErrors.${errorCode}`) : t("common.errorServer")}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <Label className="text-left text-gray-700 font-medium" htmlFor="email">
          {t("loginPage.emailHeader")}
        </Label>
        <Input
          autoComplete="username"
          id="email"
          placeholder={t("loginPage.emailPlaceholder")}
          type="email"
          className="bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
          {...register("email", {
            required: t("loginPage.errorRequiredEmail"),
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: t("loginPage.errorEmailInvalid"),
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
          {t("loginPage.passwordHeader")}
        </Label>
        <div className="relative w-full">
          <Input
            autoComplete="current-password"
            id="password"
            placeholder={t("loginPage.passwordPlaceholder")}
            type={showPassword ? "text" : "password"}
            className="w-full pr-10 bg-(--bg-placeholder) placeholder:text-(--text-placeholder)"
            {...register("password", {
              required: t("loginPage.errorRequiredPassword"),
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
        {/* En caso de errores */}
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
          {t("loginPage.forgetButton")}
        </Link>
      </div>
      <Button
        type="submit"
        // disabled={isPending || !isValid}
        className="w-full bg-(--bg-button) text-(--name-button) hover:bg-(--bg-button-press)"
      >
        {isPending
          ? t("loginPage.loggingInButton")
          : t("loginPage.loginButton")}
      </Button>
    </form>
  );
};
