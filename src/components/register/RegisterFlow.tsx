"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { KODO_USER_KEY, type KodoUser, type OnboardingSurvey } from "@/lib/kodoSession";

const ROLE_OPTIONS: { id: string; label: string }[] = [
  { id: "designer", label: "Дизайнер" },
  { id: "developer", label: "Разработчик" },
  { id: "pm", label: "Продакт / менеджер" },
  { id: "student", label: "Студент" },
  { id: "other", label: "Другое" },
];

const STACK_OPTIONS: { id: string; label: string }[] = [
  { id: "react", label: "React" },
  { id: "next", label: "Next.js" },
  { id: "html", label: "HTML / CSS / JS" },
  { id: "python", label: "Python" },
  { id: "nocode", label: "No-code" },
  { id: "other_stack", label: "Другое" },
];

const AI_OPTIONS: { id: string; label: string }[] = [
  { id: "beginner", label: "Начинающий" },
  { id: "sometimes", label: "Использую иногда" },
  { id: "regular", label: "Использую регулярно" },
];

const inputClass =
  "ui-radius-control ui-focus-control mt-1.5 w-full ui-surface-control px-3 py-2.5 text-[14px] text-kodo-fg transition-[background-color,border-color,box-shadow,color] duration-150 ease-out placeholder:text-kodo-muted/45";

const primaryBtn =
  "ui-radius-pill inline-flex h-10 w-full items-center justify-center border border-kodo-blue/28 bg-kodo-blue px-6 text-[14px] font-semibold leading-none text-kodo-bg shadow-[0_0_14px_rgba(96,135,194,0.1)] transition-[background-color,border-color,box-shadow,transform] duration-150 ease-out hover:border-kodo-blue/36 hover:bg-kodo-blue/93 hover:shadow-[0_0_18px_rgba(96,135,194,0.14)] active:translate-y-px sm:w-auto sm:min-w-[200px] sm:px-10";

const chipOff =
  "kodo-meta ui-radius-pill ui-surface-control px-3 py-1.5 font-medium text-kodo-muted/90 transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-white/[0.085] hover:text-kodo-fg/90 active:translate-y-px";
const chipOn =
  "kodo-meta ui-radius-pill border border-kodo-blue/30 bg-kodo-blue/[0.12] px-3 py-1.5 font-medium text-kodo-fg shadow-[0_0_10px_rgba(96,135,194,0.04)] transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px";

export function RegisterFlow() {
  const router = useRouter();
  const baseId = useId();
  const [step, setStep] = useState<1 | 2>(1);

  const [name, setName] = useState("Иван");
  const [email, setEmail] = useState("ivan@example.com");
  const [password, setPassword] = useState("kododemo");

  const [role, setRole] = useState<string | null>("developer");
  const [stack, setStack] = useState<string[]>(["next", "react"]);
  const [aiExperience, setAiExperience] = useState<string | null>("regular");

  function toggleStack(id: string) {
    setStack((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function submitStep1(e: React.FormEvent) {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    if (!n || !em || password.length < 4) return;
    setStep(2);
  }

  function submitStep2(e: React.FormEvent) {
    e.preventDefault();
    if (!role || stack.length === 0 || !aiExperience) return;

    const survey: OnboardingSurvey = {
      role,
      stack: [...stack],
      aiExperience,
    };
    const user: KodoUser = {
      name: name.trim(),
      email: email.trim(),
      survey,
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
            href="/login"
            className="kodo-meta inline-flex font-medium text-kodo-muted transition-colors duration-150 ease-out hover:text-kodo-fg/90"
          >
            ← Уже есть аккаунт? Войти
          </Link>
        </div>

        <div className="mt-8 flex flex-1 flex-col sm:mt-10">
          <p className="kodo-meta text-kodo-muted/90">
            {step === 1 ? "Шаг 1 из 2" : "Шаг 2 из 2"}
          </p>
          <h1 className="kodo-h1 product-page-title mt-2">
            {step === 1 ? "Вход в прототип" : "Пара вопросов"}
          </h1>
          <p className="kodo-p product-support mt-1 max-w-md">
            {step === 1
              ? "Поля уже заполнены демо-данными — можно сразу нажать «Далее» или изменить при желании. Дальше короткий опрос и доступ к сервису."
              : "Варианты уже выбраны — можно сразу «Продолжить» или поменять ответы."}
          </p>

          {step === 1 && (
            <form onSubmit={submitStep1} className="mt-8 flex flex-1 flex-col">
              <div className="ui-radius-lg ui-surface-card p-6 sm:p-7">
                <div className="space-y-4">
                  <div>
                    <label htmlFor={`${baseId}-name`} className="kodo-meta block font-medium text-kodo-muted">
                      Имя
                    </label>
                    <input
                      id={`${baseId}-name`}
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                      placeholder="Как к вам обращаться"
                      required
                    />
                  </div>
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
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={inputClass}
                      placeholder="••••••••"
                      minLength={4}
                      required
                    />
                  </div>
                </div>
                <p className="ui-divider-soft kodo-meta mt-6 border-t pt-5 leading-relaxed text-kodo-muted/90">
                  Это прототип. Мы не собираем и не сохраняем ваши данные на сервере — можно просто продолжить
                  дальше.
                </p>
                <div className="mt-6">
                  <button type="submit" className={`${primaryBtn} w-full`}>
                    Далее
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submitStep2} className="mt-8 flex flex-1 flex-col">
              <div className="ui-radius-lg ui-surface-card p-6 sm:p-7">
                <fieldset className="min-w-0 border-0 p-0">
                  <legend className="kodo-meta font-medium text-kodo-fg/90">Кто вы?</legend>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {ROLE_OPTIONS.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setRole(o.id)}
                        className={role === o.id ? chipOn : chipOff}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-8 min-w-0 border-0 p-0">
                  <legend className="kodo-meta font-medium text-kodo-fg/90">Стек / среда</legend>
                  <p className="kodo-meta mt-1 text-kodo-muted/85">Можно выбрать несколько</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {STACK_OPTIONS.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => toggleStack(o.id)}
                        className={stack.includes(o.id) ? chipOn : chipOff}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mt-8 min-w-0 border-0 p-0">
                  <legend className="kodo-meta font-medium text-kodo-fg/90">Опыт работы с ИИ</legend>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {AI_OPTIONS.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setAiExperience(o.id)}
                        className={aiExperience === o.id ? chipOn : chipOff}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="ui-divider-soft mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="kodo-meta ui-radius-pill order-2 inline-flex h-10 items-center ui-surface-control px-4 font-medium text-kodo-muted transition-[background-color,border-color,box-shadow,transform,color] duration-150 ease-out hover:border-white/[0.085] hover:bg-white/[0.04] hover:text-kodo-fg active:translate-y-px sm:order-1"
                  >
                    Назад
                  </button>
                  <button type="submit" className={`${primaryBtn} order-1 w-full sm:order-2 sm:ml-auto`}>
                    Продолжить
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
