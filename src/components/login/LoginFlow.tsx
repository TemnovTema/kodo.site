"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { KODO_USER_KEY, type KodoUser } from "@/lib/kodoSession";

const inputClass =
  "ui-radius-control ui-focus-control mt-1.5 w-full ui-surface-control px-3 py-2.5 text-[14px] text-kodo-fg transition-[background-color,border-color,box-shadow,color] duration-150 ease-out placeholder:text-kodo-muted/45";

const primaryBtn =
  "ui-radius-pill inline-flex h-10 w-full items-center justify-center border border-kodo-blue/28 bg-kodo-blue px-6 text-[14px] font-semibold leading-none text-kodo-bg shadow-[0_0_14px_rgba(96,135,194,0.1)] transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out hover:border-kodo-blue/36 hover:bg-kodo-blue/93 hover:shadow-[0_0_18px_rgba(96,135,194,0.14)] active:translate-y-px sm:w-auto sm:min-w-[200px] sm:px-10";

/** Вход в прототип без бэкенда: те же поля и визуал, что у регистрации, шаг один. */
export function LoginFlow() {
  const router = useRouter();
  const baseId = useId();
  const [email, setEmail] = useState("ivan@example.com");
  const [password, setPassword] = useState("kododemo");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const em = email.trim();
    if (!em) return;

    const user: KodoUser = {
      name: em.toLowerCase() === "ivan@example.com" ? "Иван" : em.split("@")[0] || "Гость",
      email: em,
    };
    try {
      localStorage.setItem(KODO_USER_KEY, JSON.stringify(user));
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event("kodo-user-update"));
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-kodo-bg px-4 py-8 pb-10 sm:px-6 sm:py-12 sm:pb-14">
      <div className="mx-auto flex min-h-[min(100vh-5rem,880px)] w-full max-w-[26rem] min-w-0 flex-col">
        <div className="shrink-0">
          <Link
            href="/register"
            className="kodo-meta inline-flex font-medium text-kodo-muted transition-colors duration-150 ease-out hover:text-kodo-fg/90"
          >
            ← Нет аккаунта? Регистрация
          </Link>
        </div>

        <div className="mt-8 flex flex-1 flex-col sm:mt-10">
          <p className="kodo-meta text-kodo-muted/90">Вход в прототип</p>
          <h1 className="kodo-h1 product-page-title mt-2">С возвращением</h1>
          <p className="kodo-p product-support mt-1 max-w-md">
            Демо-поля уже заполнены — нажмите «Войти в Kodo». Реальной авторизации нет, данные на сервер не уходят.
          </p>

          <form onSubmit={submit} className="mt-8 flex flex-1 flex-col">
            <div className="ui-radius-lg ui-surface-card p-6 sm:p-7">
              <div className="space-y-4">
                <div>
                  <label htmlFor={`${baseId}-email`} className="kodo-meta block font-medium text-kodo-muted">
                    Email
                  </label>
                  <input
                    id={`${baseId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor={`${baseId}-password`} className="kodo-meta block font-medium text-kodo-muted">
                    Пароль
                  </label>
                  <input
                    id={`${baseId}-password`}
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <p className="ui-divider-soft kodo-meta mt-6 border-t pt-5 leading-relaxed text-kodo-muted/90">
                Это прототип портфолио: пароль не проверяется и никуда не сохраняется — только локальная сессия в
                браузере.
              </p>
              <div className="mt-6">
                <button type="submit" className={`${primaryBtn} w-full`}>
                  Войти в Kodo
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
