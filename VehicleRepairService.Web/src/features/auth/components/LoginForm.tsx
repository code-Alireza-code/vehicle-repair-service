import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";

import { useLogin } from "../hooks/useLogin";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { useAuth } from "@/providers/AuthProvider";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const loginMutation = useLogin();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  function onSubmit(data: LoginFormValues) {
    setServerError(null);

    loginMutation.mutate(data, {
      onSuccess: (auth) => {
        setAuth(auth);

        navigate({
          to: auth.user.role === "Admin" ? "/admin" : "/customer",
          replace: true,
        });
      },
      onError: (error) => {
        if (axios.isAxiosError(error)) {
          if (error.response?.status === 401) {
            setServerError("نام کاربری یا رمز عبور اشتباه است.");
            return;
          }

          if (error.response?.status === 429) {
            setServerError(
              "تعداد درخواست‌های ورود بیش از حد مجاز است. لطفاً کمی صبر کنید و سپس دوباره تلاش کنید.",
            );
            return;
          }
        }

        setServerError("خطایی رخ داد. لطفاً دوباره تلاش کنید.");
      },
    });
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
            autoComplete="current-password"
            placeholder="رمز عبور خود را وارد کنید"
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

      {serverError && (
        <p role="alert" className="text-sm text-destructive">
          {serverError}
        </p>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? "در حال ورود..." : "ورود"}
      </Button>
    </form>
  );
}
