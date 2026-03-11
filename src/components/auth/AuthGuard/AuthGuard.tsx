"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Spinner } from "@/components/ui/Spinner";
import "./AuthGuard.scss";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, checkAuth } = useAuthStore();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (user) {
      setChecked(true);
      return;
    }
    checkAuth().then((ok) => {
      if (!ok) {
        router.replace("/login");
      } else {
        setChecked(true);
      }
    });
  }, [user, checkAuth, router]);

  if (!checked) {
    return (
      <div className="auth-guard-loading">
        <Spinner size="lg" color="blue" />
      </div>
    );
  }

  return <>{children}</>;
}
