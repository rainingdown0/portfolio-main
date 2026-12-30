"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { underlineHover } from "@/app/ui/css-effects";

const EMAIL = "kdeld1026@gmail.com";

export default function Contacts() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear the pending hide-timer if the component unmounts
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      // Restart the hide-timer on repeated clicks
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 1000);
    } catch (err) {
      // Clipboard API needs a secure context (localhost/https)
      console.error("Failed to copy email:", err);
    }
  }

  return (
    <>
      <div className="ml-0.5 flex gap-4 text-sm">
        <p>Korea</p>
        <p className="group cursor-pointer">
          <a
            href="https://github.com/rainingdown0"
            target="_blank"
            className={underlineHover}
          >
            GitHub
          </a>
        </p>
        <p className="group cursor-pointer">
          <button
            type="button"
            onClick={copyEmail}
            className={`cursor-pointer ${underlineHover}`}
          >
            {EMAIL}
          </button>
        </p>
      </div>

      <AnimatePresence>
        {copied && (
          <div className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="bg-foreground text-background rounded-full px-4 py-2 text-sm font-medium shadow-lg"
            >
              Email copied to clipboard
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
