"use client";

import { AnimatePresence, motion } from "motion/react";
import { useProcessing } from "../../state/processing-context";
import { EmptyStage } from "./empty-stage";
import { ErrorStage } from "./error-stage";
import { ProcessingStage } from "./processing-stage";
import { ReadyStage } from "./ready-stage";
import { ResultStage } from "./result-stage";
import { cn } from "@/lib/utils/cn";

const VIEWS = {
  empty: EmptyStage,
  ready: ReadyStage,
  processing: ProcessingStage,
  result: ResultStage,
  error: ErrorStage,
} as const;

/** Central canvas. Which view shows is derived from the editor phase. */
export function Stage() {
  const { phase } = useProcessing();
  const View = VIEWS[phase];
  return (
    <main
      className={cn(
        phase === "ready" || (phase === "result" && "sticky top-0 z-20"),
        "flex min-w-0 flex-1 flex-col items-center justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[24px_24px] p-4 lg:overflow-y-auto lg:p-7",
      )}
    >
      <div className="w-full max-w-180">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <View />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
