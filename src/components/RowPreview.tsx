"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = { poster: string; alt: string; video?: string; start?: number };

// Miniatura de una fila de proyecto. En escritorio, al pasar el ratón por la
// fila, reproduce el vídeo sin sonido; en móvil o con «reducir movimiento»
// se queda la imagen fija y el vídeo no se descarga.
export function RowPreview({ poster, alt, video, start }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = ref.current;
    const row = player?.closest("a");
    if (!player || !row) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    const enter = () => {
      player.preload = "auto";
      player.play().catch(() => {});
    };
    const leave = () => player.pause();
    row.addEventListener("mouseenter", enter);
    row.addEventListener("mouseleave", leave);
    return () => {
      row.removeEventListener("mouseenter", enter);
      row.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <Image src={poster} alt={alt} fill sizes="(max-width: 720px) 100vw, 320px" />
      {video && (
        <video
          ref={ref}
          src={start ? `${video}#t=${start}` : video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </>
  );
}
