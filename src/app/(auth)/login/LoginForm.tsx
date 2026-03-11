"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginSchema, type LoginFormData } from "@/schemas/auth";
import { useAuthStore } from "@/stores/authStore";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const UserIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);

const LockIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
  </svg>
);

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
    <div>
      <h1 className="mb-10 text-center text-3xl font-bold tracking-tight text-gray-900">
        Login
      </h1>

      {error && (
        <div role="alert" className="mb-6 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-base text-red-700">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 shrink-0">
            <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM8.28 7.22a.75.75 0 0 0-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06L10 11.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L11.06 10l1.72-1.72a.75.75 0 0 0-1.06-1.06L10 8.94 8.28 7.22Z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          variant="underline"
          icon={UserIcon}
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
            icon={LockIcon}
            label="Password"
            type="password"
            placeholder="Type your password"
            autoComplete="current-password"
            {...register("password")}
            error={errors.password?.message}
          />
          <div className="mt-2 text-right">
            <Link href="#" className="text-sm text-gray-600 hover:text-violet-600 transition-colors">
              Forgot password?
            </Link>
          </div>
        </div>
        <Button type="submit" variant="purple" loading={loading} className="mt-4 w-full rounded-full">
          LOGIN
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-base text-gray-600">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-violet-600 hover:text-violet-700">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
