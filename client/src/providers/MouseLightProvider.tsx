"use client";

import { useEffect, type ReactNode } from "react";

export function MouseLightProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const el = document.createElement("motion-light");
    el.id = "cursor-light";
    el.setAttribute(
      "style",
      "position:fixed;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(34,211,238,0.08) 0%,transparent 70%);pointer-events:none;z-index:1;transform:translate(-50%,-50%);transition:opacity 0.3s;"
    );
    document.body.appendChild(el);

    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };

    window.addEventListener("mousemove", move);
    return () => {
      window.removeEventListener("mousemove", move);
      el.remove();
    };
  }, []);

  return <>{children}</>;
}
