import { CheckCircle2, Clock, Wrench } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import type { Service } from "../types/service.types";

type ServiceCardProps = {
  service: Service;
  onBook: (service: Service) => void;
};

const priceFormatter = new Intl.NumberFormat("fa-IR");

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <article className="flex flex-col rounded-xl border bg-card p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Wrench className="size-5" />
        </div>

        <Badge variant={service.isActive ? "default" : "secondary"}>
          {service.isActive ? "فعال" : "غیرفعال"}
        </Badge>
      </div>

      <h3 className="mb-2 font-semibold">{service.name}</h3>

      <p className="mb-5 flex-1 text-sm leading-6 text-muted-foreground">
        {service.description || "توضیحاتی برای این خدمت ثبت نشده است."}
      </p>

      <div className="mb-4 flex items-center justify-between border-t pt-4">
        <span className="text-sm text-muted-foreground">هزینه خدمت</span>

        <span className="font-bold tabular-nums">
          {priceFormatter.format(service.price)} تومان
        </span>
      </div>

      {service.isActive ? (
        <Button className="w-full" onClick={() => onBook(service)}>
          <CheckCircle2 className="size-4" />
          رزرو نوبت
        </Button>
      ) : (
        <Button className="w-full" variant="outline" disabled>
          <Clock className="size-4" />
          در حال حاضر غیرفعال
        </Button>
      )}
    </article>
  );
}
