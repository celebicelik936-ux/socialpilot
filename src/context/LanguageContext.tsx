
"use client";

import {
  createContext,
  useContext,
  useMemo,
  ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type Language = "tr" | "en";

type LanguageContextType = {
  language: Language;
  changeLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const language: Language = pathname.startsWith("/en") ? "en" : "tr";

  const changeLanguage = (nextLanguage: Language) => {
    if (nextLanguage === language) return;

    if (nextLanguage === "en") {
      router.push(`/en${pathname === "/" ? "" : pathname}`);
    } else {
      router.push(pathname.replace(/^\/en/, "") || "/");
    }
  };

  const value = useMemo(
    () => ({ language, changeLanguage }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}

