"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-white dark:bg-navy"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-label="Loading Al Umar Trading"
        >
          <div className="w-72 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-navy-gradient font-heading text-lg font-bold text-white">
              AU
            </div>
            <p className="font-heading text-xl font-bold text-navy dark:text-white">
              Al Umar Trading
            </p>
            <div className="mt-5 h-1 overflow-hidden rounded-md bg-section dark:bg-white/10">
              <motion.div
                className="h-full bg-electric"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.85, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
