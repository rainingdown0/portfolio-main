"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const skills = [
  { name: "JavaScript", src: "javascript.svg" },
  { name: "TypeScript", src: "typescript.svg" },
  { name: "React", src: "react.svg" },
  { name: "React Router", src: "react-router.svg" },
  { name: "Next.js", src: "nextjs.svg" },
  { name: "Tailwind", src: "tailwind.svg" },
  { name: "Motion", src: "motion.svg" },
  { name: "Prisma", src: "prisma.svg" },
  { name: "Vercel", src: "vercel.svg" },
  { name: "Figma", src: "figma.svg" },
];

const learning = [
  { name: "Three.js", src: "threejs.svg" },
  { name: "GSAP", src: "gsap.svg" },
  { name: "Vitest", src: "vitest.svg" },
  { name: "Electron", src: "electron.svg" },
  { name: "NestJS", src: "nestjs.svg" },
];

export default function Skills() {
  // State lifted from each Skill to this parent: siblings can't coordinate
  // on their own, so the common parent owns it. Each state holds at most
  // one skill name, which guarantees at most one visible tooltip.
  const [hovered, setHovered] = useState<string | null>(null);
  const [clicked, setClicked] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function clickSkill(name: string) {
    setClicked(name);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setClicked(null), 1000);
  }

  function hoverSkill(name: string) {
    setHovered(name);
    // Hovering takes over and dismisses any click-pinned tooltip, so a
    // pinned tooltip never "jumps back" when the mouse leaves another icon.
    setClicked(null);
  }

  // A single active name — hover wins over click — means only one tooltip
  // can be present across both rows at any moment.
  const active = hovered ?? clicked;

  const renderIcons = (items: { name: string; src: string }[]) => (
    <div className="flex w-full flex-wrap gap-4">
      {items.map((s) => (
        <Skill
          key={s.name}
          name={s.name}
          src={s.src}
          show={active === s.name}
          onHoverStart={() => hoverSkill(s.name)}
          onHoverEnd={() => setHovered(null)}
          onClick={() => clickSkill(s.name)}
        />
      ))}
    </div>
  );

  return (
    <>
      <section className="flex flex-col gap-2">
        <p className="text-sm font-bold uppercase">Skills</p>
        {renderIcons(skills)}
      </section>

      <section className="flex flex-col gap-2">
        <p className="text-sm font-bold uppercase">Learning</p>
        {renderIcons(learning)}
      </section>
    </>
  );
}

type SkillProps = {
  name: string;
  src: string;
  show: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
};

// Presentational now: all state and timers live in the parent.
function Skill({
  name,
  src,
  show,
  onHoverStart,
  onHoverEnd,
  onClick,
}: SkillProps) {
  return (
    <div
      className="relative"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onClick}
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
