"use client";
import Image from "next/image";
import { motion } from "motion/react";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title?: string;
};

// Draggable anywhere, springs back to its origin on release (dragSnapToOrigin).
// draggable={false} stops the browser's native image drag from fighting
// motion's pointer-based drag; touch-none enables dragging on touch screens.
export default function DraggableImage({
  src,
  alt,
  width,
  height,
  title,
}: Props) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      // Snap-back spring: damping 12 is well below critical (~35 for
      // stiffness 300), so the return visibly bounces. Lower damping =
      // more wobble; higher stiffness = faster snap. Defaults (200/40)
      // are overdamped — no bounce at all.
      dragTransition={{ bounceStiffness: 1600, bounceDamping: 10 }}
      className="z-20 w-fit cursor-grab touch-none active:cursor-grabbing"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        title={title}
        draggable={false}
      />
    </motion.div>
  );
}
