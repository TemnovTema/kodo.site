import { permanentRedirect } from "next/navigation";

/** Список сценариев и хаб форматов перенесены на `/tasks`. */
export default function ScenariosIndexRedirect() {
  permanentRedirect("/tasks");
}
