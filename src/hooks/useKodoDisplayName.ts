"use client";

import { useEffect, useState } from "react";
import { KODO_USER_KEY, parseKodoUser } from "@/lib/kodoSession";

const DEMO_NAME = "Иван Иванов";

export function useKodoDisplayName() {
  const [displayName, setDisplayName] = useState(DEMO_NAME);

  useEffect(() => {
    function read() {
      try {
        const u = parseKodoUser(localStorage.getItem(KODO_USER_KEY));
        setDisplayName(u?.name?.trim() || DEMO_NAME);
      } catch {
        setDisplayName(DEMO_NAME);
      }
    }
    read();
    window.addEventListener("kodo-user-update", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("kodo-user-update", read);
      window.removeEventListener("storage", read);
    };
  }, []);

  return displayName;
}
