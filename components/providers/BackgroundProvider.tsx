"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useSiteConfig } from "@/components/providers/SiteConfigProvider";

interface BackgroundContextType {
  bgImage: string;
  bgBlur: number;
  setBgImage: (img: string) => void;
  setBgBlur: (blur: number) => void;
}

const BackgroundContext = createContext<BackgroundContextType>({
  bgImage: "",
  bgBlur: 0,
  setBgImage: () => {},
  setBgBlur: () => {},
});

export function useBackground() {
  return useContext(BackgroundContext);
}

export function BackgroundProvider({ children }: { children: ReactNode }) {
  const siteConfig = useSiteConfig();
  const [bgImage, setBgImage] = useState(siteConfig.bgImages.at(-1) || "");
  const [bgBlur, setBgBlur] = useState(20);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedImg = localStorage.getItem("bg-image");
    const savedBlur = localStorage.getItem("bg-blur");

    if (savedImg && siteConfig.bgImages.includes(savedImg)) {
      setBgImage(savedImg);
    } else {
      setBgImage(siteConfig.bgImages[siteConfig.bgImages.length - 1]);
    }

    setBgBlur(savedBlur ? Number(savedBlur) : 20);
    setMounted(true);
  }, [siteConfig.bgImages]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("bg-image", bgImage);
    }
  }, [bgImage, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("bg-blur", String(bgBlur));
    }
  }, [bgBlur, mounted]);



  return (
    <BackgroundContext.Provider value={{ bgImage, bgBlur, setBgImage, setBgBlur }}>
      {children}
    </BackgroundContext.Provider>
  );
}
