import { Link } from "@tanstack/react-router";
import { ArrowLeft, CarFront, Wrench } from "lucide-react";
import type { ReactNode } from "react";

type QuickActionProps = {
  title: string;
  description: string;
  icon: ReactNode;
  href: "/customer/services" | "/customer/vehicles";
};

function QuickAction({ title, description, icon, href }: QuickActionProps) {
  return (
    <Link
      to={href}
      className="flex items-center gap-4 rounded-xl border bg-card p-5 transition-colors hover:bg-accent/50"
    >
      <div className="rounded-lg bg-primary/10 p-3 text-primary">{icon}</div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>

      <ArrowLeft className="size-4 shrink-0 text-muted-foreground" />
    </Link>
  );
}

export function QuickActions() {
  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold">دسترسی سریع</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <QuickAction
          title="ثبت نوبت جدید"
          description="انتخاب خودرو و خدمت مورد نظر"
          icon={<Wrench className="size-5" />}
          href="/customer/services"
        />

        <QuickAction
          title="مدیریت خودروها"
          description="مشاهده و مدیریت خودروهای ثبت‌شده"
          icon={<CarFront className="size-5" />}
          href="/customer/vehicles"
        />
      </div>
    </section>
  );
}
