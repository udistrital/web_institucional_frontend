"use client";

import { useEffect, useRef } from "react";
import AudienceNav from "./audience-nav/audience-nav";
import Header from "./header";
import type { ServiceProfile } from "@/navegation/audience_services";

export default function HeaderContainerClient({
  profiles,
}: {
  profiles: ServiceProfile[];
}) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const apply = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty("--header-h", `${h}px`);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    window.addEventListener("resize", apply);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, []);

  return (
    <>
      <AudienceNav profiles={profiles} />
      <Header ref={headerRef} />
    </>
  );
}
