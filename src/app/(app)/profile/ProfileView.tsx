"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";
import "./ProfileView.scss";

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
      <PageContainer narrow>
        <div className="profile-card">
          <div className="profile-card__header">
            <Avatar name={user.email} size="lg" />
            <h2 className="profile-card__email">{user.email}</h2>
            <p className="profile-card__id">User ID: {user.id}</p>
          </div>
          <div className="profile-card__actions">
            <Button variant="danger" onClick={handleLogout} fullWidth>
              Sign Out
            </Button>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
