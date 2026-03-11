"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";

export function ProfileView() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  if (!user) return null;

  return (
    <>
      <Header title="Profile" />
      <PageContainer className="max-w-lg">
        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex flex-col items-center">
            <Avatar name={user.email} size="lg" />
            <h2 className="mt-3 text-lg font-semibold text-gray-900">{user.email}</h2>
            <p className="text-base text-gray-600">User ID: {user.id}</p>
          </div>
          <div className="mt-6">
            <Button variant="danger" onClick={handleLogout} className="w-full">
              Sign Out
            </Button>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
