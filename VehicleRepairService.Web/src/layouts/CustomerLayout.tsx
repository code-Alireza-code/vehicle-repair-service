import { useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  CalendarDays,
  CarFront,
  LayoutDashboard,
  LogOut,
  UserRound,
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
} from "@/components/ui/sidebar";
import { logout } from "@/features/auth/api/auth.api";
import { useAuth } from "@/providers/AuthProvider";

type CustomerLayoutProps = {
  children: ReactNode;
};

const navigationItems = [
  {
    title: "داشبورد",
    url: "/customer",
    icon: LayoutDashboard,
  },
  {
    title: "خودروهای من",
    url: "/customer/vehicles",
    icon: CarFront,
  },
  {
    title: "نوبت‌های من",
    url: "/customer/appointments",
    icon: CalendarDays,
  },
  {
    title: "خدمات",
    url: "/customer/services",
    icon: Wrench,
  },
  {
    title: "حساب کاربری",
    url: "/customer/account",
    icon: UserRound,
  },
] as const;

export function CustomerLayout({ children }: CustomerLayoutProps) {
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
        variant="inset"
        collapsible="offcanvas"
        className="min-h-svh"
      >
        <SidebarHeader>
          <div className="px-3 py-4">
            <h1 className="text-lg font-bold text-primary">تعمیر خودرو</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              سامانه نوبت‌دهی
            </p>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>منوی اصلی</SidebarGroupLabel>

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
        <main className="mx-auto w-full max-w-360 px-4 py-6 pb-24 md:px-6 md:pb-6">
          {children}
        </main>
      </SidebarInset>

      {/* Mobile navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.url;

            return (
              <Link
                key={item.url}
                to={item.url}
                className={`flex flex-col items-center justify-center gap-1 py-3 text-xs transition-colors ${
                  isActive
                    ? "font-semibold text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="size-5" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </SidebarProvider>
  );
}
