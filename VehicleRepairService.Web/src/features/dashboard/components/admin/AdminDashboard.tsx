import { PageHeader } from "@/components/shared/PageHeader";

import { AdminDashboardStats } from "./AdminDashboardStats";
import { AdminRecentAppointments } from "./AdminRecentAppointments";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="داشبورد مدیریت"
        description="نمای کلی از وضعیت مشتریان و نوبت‌های تعمیرگاه."
      />

      <AdminDashboardStats />

      <AdminRecentAppointments />
    </div>
  );
}
