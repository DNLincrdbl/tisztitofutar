"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";

const OzoneScene = dynamic(() => import("../../OzoneScene"), { ssr: false });

let webgl: boolean | null = null;
function hasWebGL() {
  if (webgl === null) {
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}
const noop = () => () => {};

/** CleanOzone: an O₃ molecule floating among bubbles, behind glass. */
export function OzoneGlass({ src, alt }: { src: string; alt: string }) {
  const can3d = useSyncExternalStore(noop, hasWebGL, () => false);
  return (
    <>
      <Image src={src} alt={alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(10,42,44,0.2),rgba(6,25,26,0.85))]" aria-hidden="true" />
      {can3d && (
        <div className="absolute inset-0">
          <OzoneScene />
        </div>
      )}
    </>
  );
}
