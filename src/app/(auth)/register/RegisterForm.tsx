"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { registerSchema, type RegisterFormData } from "@/schemas/auth";
import { useAuthStore } from "@/stores/authStore";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { EmailIcon, LockIcon, ShieldIcon } from "@/components/ui/icons";
import "./RegisterForm.scss";

export function RegisterForm() {
  const router = useRouter();
  const { register: registerUser, loading, error, clearError } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    clearError();
    const ok = await registerUser(data.email, data.password);
    if (ok) {
      router.push("/login");
    }
  };

  return (
    <div className="register-form">
      <h1 className="register-form__title">Sign Up</h1>

      {error && <Alert>{error}</Alert>}

      <form onSubmit={handleSubmit(onSubmit)} className="register-form__fields">
        <Input
          variant="underline"
          icon={<EmailIcon />}
          label="Email"
          type="email"
          placeholder="Type your email"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
        />
        <Input
          variant="underline"
          icon={<LockIcon />}
          label="Password"
          type="password"
          placeholder="Type your password"
          autoComplete="new-password"
          {...register("password")}
          error={errors.password?.message}
        />
        <Input
          variant="underline"
          icon={<ShieldIcon />}
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          autoComplete="new-password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
        <Button type="submit" variant="purple" loading={loading} fullWidth rounded className="register-form__submit">
          SIGN UP
        </Button>
      </form>

      <div className="register-form__footer">
        <p>
          Already have an account?{" "}
          <Link href="/login" className="register-form__link">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
