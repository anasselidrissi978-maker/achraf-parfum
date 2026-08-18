"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useUI } from "@/lib/store";

export function RouteOverlayReset() {
  const pathname = usePathname();
  const closeOverlays = useUI((state) => state.closeOverlays);

  useEffect(() => {
    closeOverlays();
  }, [pathname, closeOverlays]);

  return null;
}
