"use client";

import React, { useEffect, useRef } from "react";
import type {
  LandingSectionStyles,
  LandingFieldStyle,
} from "../../lib/landing-types";

export type InstagramSectionProps = {
  title?: string;
  feedId?: string;
  postsCount?: number;
  styles?: LandingSectionStyles;
  fieldStyles?: Record<string, LandingFieldStyle>;
};

export default function InstagramSection({
  title = "Síguenos en Instagram",
  feedId = "",
  postsCount = 6,
  styles,
  fieldStyles,
}: InstagramSectionProps) {
  const widgetRef = useRef<HTMLDivElement>(null);
  const scriptLoaded = useRef(false);

  const paddingTop = styles?.paddingTop || (typeof window !== "undefined" && window.innerWidth < 768 ? "1rem" : "2rem");
  const paddingBottom = styles?.paddingBottom || (typeof window !== "undefined" && window.innerWidth < 768 ? "1rem" : "2rem");
  const borderRadius = styles?.borderRadius || "1rem";

  useEffect(() => {
    if (!feedId) return;

    // Usar la misma lógica que Behold recomienda para evitar cargar el script múltiples veces
    if ((window as any).__bhldScript) return;
    (window as any).__bhldScript = true;

    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://w.behold.so/widget.js";
    setTimeout(() => {
      document.head.appendChild(script);
    }, 0);

    return () => {
      // No eliminamos el script porque puede ser usado por otros widgets
    };
  }, [feedId]);

  return (
    <section
      style={{
        paddingTop,
        paddingBottom,
        background: "var(--bg)",
        color: "var(--text)",
      }}
      className="w-full max-w-full px-2 md:px-4 flex flex-col items-center m-0"
    >
      {/* Título */}
      {title && (
        <h2
          className="section-title text-center py-2"
          style={fieldStyles?.title || { color: "var(--text)" }}
        >
          {title}
        </h2>
      )}

      {/* Widget de Behold */}
      <div
        ref={widgetRef}
        className="w-full max-w-7xl mx-auto"
        style={{ borderRadius }}
      >
        {feedId ? (
          <behold-widget
            feed-id={feedId}
            style={{
              width: "100%",
              display: "block",
            }}
          />
        ) : (
          <div
            className="flex items-center justify-center p-8 rounded-2xl"
            style={{
              background: "var(--bgSecondary)",
              minHeight: "200px",
            }}
          >
            <p className="text-sm opacity-70">
              Configura tu feed ID de Behold en el panel de administración
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
