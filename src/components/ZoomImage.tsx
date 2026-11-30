"use client";

import Image from "next/image";
import { useRef } from "react";

type Props = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  sizes: string;
  enlargeLabel: string;
  closeLabel: string;
};

// Imagen que se abre a pantalla completa al pulsarla (<dialog> nativo:
// Esc la cierra y el foco vuelve solo al botón).
export function ZoomImage({ src, width, height, alt, caption, sizes, enlargeLabel, closeLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const animated = src.endsWith(".gif");

  return (
    <>
      <button type="button" className="zoom" onClick={() => dialog.current?.showModal()} aria-label={`${enlargeLabel}: ${alt}`}>
        <Image src={src} width={width} height={height} alt={alt} sizes={sizes} unoptimized={animated} />
      </button>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={alt}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <figure>
          <Image src={src} width={width} height={height} alt={alt} sizes="92vw" unoptimized={animated} />
          <figcaption>{caption}</figcaption>
        </figure>
        <button type="button" className="lightbox__close" onClick={() => dialog.current?.close()}>
          {closeLabel} ✕
        </button>
      </dialog>
    </>
  );
}
