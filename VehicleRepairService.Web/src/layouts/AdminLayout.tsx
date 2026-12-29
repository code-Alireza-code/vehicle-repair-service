import { useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  CalendarDays,
  CarFront,
  LayoutDashboard,
  LogOut,
  Users,
  Wrench,
} from "lucide-react";
import { toast } from "sonner";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { logout } from "@/features/auth/api/auth.api";
import { useAuth } from "@/providers/AuthProvider";

type AdminLayoutProps = {
  children: ReactNode;
};

const navigationItems = [
  {
    title: "داشبورد",
    url: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "مدیریت نوبت‌ها",
    url: "/admin/appointments",
    icon: CalendarDays,
  },
  {
    title: "مدیریت مشتریان",
    url: "/admin/customers",
    icon: Users,
  },
  {
    title: "مدیریت مدل‌های خودرو",
    url: "/admin/vehicle-models",
    icon: CarFront,
  },
  {
    title: "مدیریت خدمات",
    url: "/admin/services",
    icon: Wrench,
  },
] as const;

export function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const navigate = useNavigate();
  const { clearAuth } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logout();
      clearAuth();
      toast.success("با موفقیت از حساب کاربری خارج شدید.");
      void navigate({ to: "/login" });
    } catch {
      toast.error("خروج از حساب کاربری با خطا مواجه شد.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <SidebarProvider>
      <Sidebar
        side="right"
        variant="sidebar"
        collapsible="offcanvas"
        className="min-h-svh"
      >
        <SidebarHeader>
          <div className="px-3 py-4">
            <h1 className="text-lg font-bold text-primary">تعمیر خودرو</h1>
            <p className="mt-1 text-xs text-muted-foreground">پنل مدیریت</p>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>مدیریت سامانه</SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.url;

                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton
                        render={<Link to={item.url} />}
                        isActive={isActive}
                        tooltip={item.title}
                      >
                        <Icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => void handleLogout()}
                disabled={isLoggingOut}
                tooltip="خروج از حساب کاربری"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <LogOut />
                <span>
                  {isLoggingOut ? "در حال خروج..." : "خروج از حساب کاربری"}
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="min-h-svh bg-background">
        <header className="flex h-14 items-center border-b border-border px-4 md:px-6">
          <SidebarTrigger />
          <span className="ms-3 text-sm font-medium text-muted-foreground">
            پنل مدیریت
          </span>
        </header>

        <main className="mx-auto w-full max-w-360 px-4 py-6 md:px-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
