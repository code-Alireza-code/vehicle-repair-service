import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogOut, UserRound } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/PageHeader";
import { useAuth } from "@/providers/AuthProvider";
import { logout } from "../api/auth.api";

export default function CustomerAccount() {
  const navigate = useNavigate();
  const { user, clearAuth } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await logout();
      clearAuth();
      toast.success("با موفقیت از حساب کاربری خارج شدید.");
      await navigate({ to: "/login" });
    } catch {
      toast.error("خروج از حساب انجام نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div>
      <PageHeader
        title="حساب کاربری"
        description="اطلاعات حساب کاربری خود را مشاهده کنید."
      />

      <div className="max-w-xl rounded-xl border bg-card p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <UserRound className="size-6" />
          </div>

          <div>
            <h2 className="font-semibold">{user?.username}</h2>
            <p className="mt-1 text-sm text-muted-foreground">مشتری</p>
          </div>
        </div>

        <div className="my-6 border-t" />

        <Button
          variant="destructive"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full sm:w-auto"
        >
          <LogOut className="size-4" />
          {isLoggingOut ? "در حال خروج..." : "خروج از حساب کاربری"}
        </Button>
      </div>
    </div>
  );
}
