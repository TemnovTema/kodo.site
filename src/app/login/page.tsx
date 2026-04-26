import dynamic from "next/dynamic";
import { AppShell } from "@/components/layout/AppShell";

const LoginFlow = dynamic(
  () => import("@/components/login/LoginFlow").then((m) => ({ default: m.LoginFlow })),
  {
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-kodo-bg px-4" role="status" aria-busy="true">
        <p className="kodo-p text-kodo-muted">Загрузка…</p>
      </div>
    ),
  },
);

export default function LoginPage() {
  return (
    <AppShell navVariant="none">
      <LoginFlow />
    </AppShell>
  );
}
