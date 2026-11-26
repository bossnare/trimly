"use client";

import { FileImage } from "lucide-react";
import { PreviewImage } from "@/components/shared/preview-image";
import { useEditor } from "../../state/editor-context";

export function ReadyStage() {
  const { state } = useEditor();
  const source = state.source;
  if (!source) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="border-input bg-muted relative aspect-[4/3] overflow-hidden rounded-xl border xl:mt-20">
        <PreviewImage src={source.objectUrl} alt={`Original image: ${source.name}`} />
      </div>
      <div className="border-input bg-card flex min-w-0 items-center gap-3 rounded-xl border px-4 py-3">
        <FileImage aria-hidden className="text-brand size-5 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{source.name}</p>
          <p className="text-muted-foreground text-xs">
            {source.width} × {source.height} px · {(source.size / 1024 / 1024).toFixed(2)} MB
          </p>
        </div>
        <span className="text-muted-foreground shrink-0 text-xs font-medium">Ready</span>
      </div>
    </div>
  );
}
