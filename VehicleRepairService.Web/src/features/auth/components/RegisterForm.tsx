import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";

import { useRegister } from "../hooks/useRegister";
import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/register.schema";
import { useAuth } from "@/providers/AuthProvider";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const registerMutation = useRegister();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: RegisterFormValues) {
    setServerError(null);

    registerMutation.mutate(
      {
        username: data.username,
        password: data.password,
      },
      {
        onSuccess: (auth) => {
          setAuth(auth);

          navigate({
            to: auth.user.role === "Admin" ? "/admin" : "/customer",
            replace: true,
          });
        },
        onError: (error) => {
          if (axios.isAxiosError(error)) {
            if (error.response?.status === 409) {
              setServerError("این نام کاربری قبلاً ثبت شده است.");
              return;
            }

            if (error.response?.status === 400) {
              setServerError("اطلاعات ثبت‌نام معتبر نیست.");
              return;
            }
          }

          setServerError("خطایی رخ داد. لطفاً دوباره تلاش کنید.");
        },
      },
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="username">نام کاربری</Label>

        <Input
          id="username"
          autoComplete="username"
          placeholder="نام کاربری خود را وارد کنید"
          {...register("username")}
          aria-invalid={!!errors.username}
        />

        {errors.username && (
          <p className="text-sm text-destructive">{errors.username.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">رمز عبور</Label>

        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="حداقل ۸ کاراکتر"
            className="ps-10"
            {...register("password")}
            aria-invalid={!!errors.password}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            className="absolute inset-y-0 inset-s-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            aria-pressed={showPassword}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>

        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="confirmPassword">تکرار رمز عبور</Label>

        <div className="relative">
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="رمز عبور را دوباره وارد کنید"
            className="ps-10"
            {...register("confirmPassword")}
            aria-invalid={!!errors.confirmPassword}
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((current) => !current)}
            className="absolute inset-y-0 inset-s-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
            aria-label={
              showConfirmPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
            }
            aria-pressed={showConfirmPassword}
          >
            {showConfirmPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>

        {errors.confirmPassword && (
          <p className="text-sm text-destructive">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={registerMutation.isPending}
      >
        {registerMutation.isPending ? "در حال ثبت‌نام..." : "ایجاد حساب کاربری"}
      </Button>
    </form>
  );
}
