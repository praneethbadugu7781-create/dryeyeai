"use client";

import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { MouseLightProvider } from "./MouseLightProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <MouseLightProvider>{children}</MouseLightProvider>
    </SmoothScrollProvider>
  );
}
