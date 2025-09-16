"use client";

import { useEffect, useState } from "react";

export function useSidebarDefaultOpen() {
  const [defaultOpen, setDefaultOpen] = useState<boolean | null>(null); // null = loading

  useEffect(() => {
    const cookieValue = document.cookie
      .split("; ")
      .find((row) => row.startsWith("sidebar_state="))
      ?.split("=")[1];

    setDefaultOpen(cookieValue === "true");
  }, []);

  return defaultOpen;
}
