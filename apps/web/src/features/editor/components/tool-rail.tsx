"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { useEditor } from "../state/editor-context";
import { TOOLS } from "../tool-meta";

export function ToolRail() {
  const { state, actions } = useEditor();
  return (
    <nav
      aria-label="Tools"
      className="border-border bg-background sticky top-0 z-50 flex shrink-0 gap-1 overflow-x-auto border-b p-3 shadow-lg lg:w-60 lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0"
    >
      {TOOLS.map(({ id, label, icon: Icon }) => {
        const active = state.tool === id;
        return (
          <button
            key={id}
            type="button"
            aria-current={active ? "true" : undefined}
            onClick={() => actions.setTool(id)}
            className={cn(
              "focus-visible:outline-ring relative flex min-h-12 shrink-0 cursor-pointer items-center gap-3 rounded-md px-3.5 font-semibold whitespace-nowrap transition-colors focus-visible:outline-2",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId="tool-rail-active"
                className="bg-muted border-brand absolute inset-0 rounded-md"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              >
                <span aria-hidden className="bg-brand absolute inset-y-3 left-0 w-0.75 rounded-r-full" />
              </motion.span>
            )}
            <Icon aria-hidden className="relative size-5 shrink-0" />
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
