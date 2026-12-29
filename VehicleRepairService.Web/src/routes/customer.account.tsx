import { createFileRoute } from "@tanstack/react-router";

import CustomerAccount from "@/features/auth/components/CustomerAccount";

export const Route = createFileRoute("/customer/account")({
  component: CustomerAccount,
});
