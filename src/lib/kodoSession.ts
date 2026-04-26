/** Локальная сессия прототипа (без бэкенда). Пароль не сохраняем. */

export const KODO_USER_KEY = "kodo-user";

export type OnboardingSurvey = {
  role: string;
  stack: string[];
  aiExperience: string;
};

export type KodoUser = {
  name: string;
  email: string;
  survey?: OnboardingSurvey;
};

export function parseKodoUser(raw: string | null): KodoUser | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as unknown;
    if (!v || typeof v !== "object") return null;
    const name = (v as { name?: unknown }).name;
    const email = (v as { email?: unknown }).email;
    if (typeof name !== "string" || typeof email !== "string") return null;
    const out: KodoUser = { name: name.trim(), email: email.trim() };
    const survey = (v as { survey?: unknown }).survey;
    if (survey && typeof survey === "object") {
      const role = (survey as { role?: unknown }).role;
      const stack = (survey as { stack?: unknown }).stack;
      const aiExperience = (survey as { aiExperience?: unknown }).aiExperience;
      if (
        typeof role === "string" &&
        Array.isArray(stack) &&
        stack.every((x) => typeof x === "string") &&
        typeof aiExperience === "string"
      ) {
        out.survey = { role, stack, aiExperience };
      }
    }
    return out;
  } catch {
    return null;
  }
}
