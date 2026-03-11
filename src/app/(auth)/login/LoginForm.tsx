"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginSchema, type LoginFormData } from "@/schemas/auth";
import { useAuthStore } from "@/stores/authStore";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { UserIcon, LockIcon } from "@/components/ui/icons";
import "./LoginForm.scss";

export function LoginForm() {
  const router = useRouter();
  const { login, loading, error, clearError } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    clearError();
    const ok = await login(data.email, data.password);
    if (ok) {
      router.push("/contacts");
    }
  };

  return (
    <div className="login-form">
      <h1 className="login-form__title">Login</h1>

      {error && <Alert>{error}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="login-form__fields">
        <Input
          variant="underline"
          icon={<UserIcon />}
          label="Username"
          type="email"
          placeholder="Type your username"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
        />
        <div>
          <Input
            variant="underline"
            icon={<LockIcon />}
            label="Password"
            type="password"
            placeholder="Type your password"
            autoComplete="current-password"
            {...register("password")}
            error={errors.password?.message}
          />
          <div className="login-form__forgot-wrapper">
            <Link href="#" className="login-form__forgot-link">
              Forgot password?
            </Link>
          </div>
        </div>
        <Button type="submit" variant="purple" loading={loading} fullWidth rounded className="login-form__submit">
          LOGIN
        </Button>
      </form>

      <div className="login-form__footer">
        <p>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="login-form__link">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
