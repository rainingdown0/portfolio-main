"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { underlineHover } from "@/app/ui/css-effects";
import projects from "@/app/data/projects.json";

// Below Tailwind's `md` breakpoint the panel is full-screen (w-full), so the
// page behind it must not scroll. Keep in sync with the panel's `md:` class.
// Rem-based so it matches Tailwind exactly, even under browser zoom.
const FULL_SCREEN_QUERY = "(width < 48rem)";

export default function Projects() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock page scroll only while the panel is full-screen (below `md`).
  // At `md+` the panel is a side drawer, so main stays scrollable.
  // overscroll-contain on the list can't stop chaining when the list has
  // zero scrollable range — browsers skip it and wheel through to the page.
  useEffect(() => {
    if (!isOpen) return;
    const mq = window.matchMedia(FULL_SCREEN_QUERY);
    const previous = document.body.style.overflow;

    const update = () => {
      document.body.style.overflow = mq.matches ? "hidden" : previous;
    };
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  return (
    <motion.div
      id="projects-panel"
      className="fixed top-0 right-0 z-30 flex h-svh w-full flex-col bg-neutral-900 md:w-lg"
      initial={false}
      animate={{ x: isOpen ? "0%" : "100%" }}
      transition={{ type: "spring", bounce: 0 }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="projects-panel"
        className="group text-foreground absolute right-full cursor-pointer p-6 text-sm font-bold uppercase mix-blend-difference"
      >
        <span className={underlineHover}>Projects</span>
      </button>
      <button
        onClick={() => setIsOpen(false)}
        className="group w-fit cursor-pointer p-6 text-sm font-bold uppercase"
      >
        <span className={underlineHover}>Close</span>
      </button>
      <div className="flex min-h-0 w-full flex-1 flex-col overflow-y-scroll overscroll-contain">
        {projects.map((p) => (
          <Project
            key={p.id}
            {...p}
            onSelect={() => {
              // Small screens: the panel covers everything, so close it after
              // choosing a project. Large screens: the drawer stays open.
              if (window.matchMedia(FULL_SCREEN_QUERY).matches)
                setIsOpen(false);
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function Project({
  id = "#",
  name = "Project",
  shortDesc = "Project Description",
  endDate = "End Date",
  onSelect = () => {},
}) {
  const router = useRouter();

  function handleClick() {
    onSelect();
    router.push(`/projects/${id}`);
  }

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      onClick={handleClick}
      className="flex w-full shrink-0 cursor-pointer flex-col p-6"
    >
      <motion.div
        variants={{ rest: { x: 0 }, hover: { x: "3%" } }}
        transition={{ type: "spring", bounce: 0.3, duration: 0.3 }}
      >
        <div className="flex items-start justify-between gap-0.5">
          <h4 className="truncate text-xl font-bold uppercase">{name}</h4>
          <p className="text-xs whitespace-nowrap">{endDate}</p>
        </div>
        <p className="truncate text-sm">{shortDesc}</p>
      </motion.div>
    </motion.div>
  );
}
