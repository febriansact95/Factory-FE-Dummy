import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { id } from "./id";
import { en } from "./en";

export type Lang = "id" | "en";
type Dict = typeof id;

type TranslatorValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (key: string, vars?: Record<string, any>) => string;
};

const STORAGE_KEY = "fd_lang";

function getInitialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" || saved === "id" ? saved : "id";
}

const TranslatorContext = createContext<TranslatorValue | null>(null);

function getByPath(obj: any, path: string) {
  return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
}

function interpolate(template: string, vars?: Record<string, any>) {
  if (!vars) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, v) => String(vars[v] ?? ""));
}

export function TranslatorProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const dict: Dict = useMemo(() => (lang === "id" ? id : (en as unknown as Dict)), [lang]);

  const value = useMemo<TranslatorValue>(() => {
    return {
      lang,
      setLang,
      t: (key: string, vars?: Record<string, any>) => {
        const raw = getByPath(dict, key);
        if (typeof raw !== "string") return key; // fallback
        return interpolate(raw, vars);
      },
    };
  }, [lang, dict]);

  return <TranslatorContext.Provider value={value}>{children}</TranslatorContext.Provider>;
}

export function useTranslator() {
  const ctx = useContext(TranslatorContext);
  if (!ctx) {
    throw new Error("useTranslator must be used within <TranslatorProvider />");
  }
  return ctx;
}
