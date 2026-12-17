"use client";

import { createContext, useContext, type ReactNode } from "react";
import { siteConfig } from "@/siteConfig";

const Context = createContext(siteConfig);
export function useSiteConfig() { return useContext(Context); }

export function SiteConfigProvider({ children, initialConfig }: { children: ReactNode; initialConfig: typeof siteConfig }) {
  return <Context.Provider value={initialConfig}>{children}</Context.Provider>;
}
