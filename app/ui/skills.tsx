"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function Skills() {
  return (
    <>
      <section className="flex flex-col gap-2">
        <p className="text-sm font-light uppercase">Skills</p>
        <div className="flex w-full flex-wrap gap-4">
          <Skill name="JavaScript" src="javascript.svg" />
          <Skill name="TypeScript" src="typescript.svg" />
          <Skill name="React" src="react.svg" />
          <Skill name="React Router" src="react-router.svg" />
          <Skill name="Next.js" src="nextjs.svg" />
          <Skill name="Tailwind" src="tailwind.svg" />
          <Skill name="Motion" src="motion.svg" />
          <Skill name="Prisma" src="prisma.svg" />
          <Skill name="Neon" src="neon.svg" />
          <Skill name="Vercel" src="vercel.svg" />
          <Skill name="Figma" src="figma.svg" />
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <p className="text-sm font-light uppercase">Learning</p>
        <div className="flex w-full flex-wrap gap-4">
          <Skill name="Three.js" src="threejs.svg" />
          <Skill name="GSAP" src="gsap.svg" />
        </div>
      </section>
    </>
  );
}

function Skill({ name = "Skill", src = "" }) {
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function showTooltip() {
    setClicked(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setClicked(false), 1000);
  }

  const show = hovered || clicked;

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={showTooltip}
    >
      <Image
        src={`/skills/${src}`}
        alt={name}
        width={32}
        height={32}
        className="h-8 w-8 object-contain"
      />
      {/* Positioning lives on this plain wrapper so motion's transforms
          never fight the centering classes. aria-hidden: the img alt
          already announces the name. z-10 goes on THIS wrapper: its
          translate property makes it a stacking context, so a z-index
          on the motion.div inside would be trapped. z-10 ties with the
          fixed panel's z-10, and the panel comes later in the DOM, so
          the panel still covers the tooltip. */}
      <div className="pointer-events-none absolute top-full left-1/2 z-10 mt-4 -translate-x-1/2">
        <AnimatePresence>
          {show && (
            <motion.div
              initial={{ opacity: 0, y: -2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.15 }}
              aria-hidden="true"
              className="bg-foreground text-background rounded-full px-2 py-1 text-xs whitespace-nowrap"
            >
              {name}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
