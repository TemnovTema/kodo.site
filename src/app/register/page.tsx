import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/AppShell";

const RegisterFlow = dynamic(
  () => import("@/components/register/RegisterFlow").then((m) => ({ default: m.RegisterFlow })),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-kodo-bg px-4" role="status" aria-busy="true">
        <p className="kodo-p text-kodo-muted">Загрузка…</p>
      </div>
    ),
  },
);

export default function RegisterPage() {
  return (
    <AppShell navVariant="none">
      <RegisterFlow />
    </AppShell>
  );
}
