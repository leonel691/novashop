"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ImageIcon, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

const MAX_BYTES = 5 * 1024 * 1024;

type ImageDropzoneProps = {
  value?: string;
  onChange: (value: string) => void;
  onFile?: (file: File) => void;
  label?: string;
  hint?: string;
  className?: string;
  previewClassName?: string;
};

export function ImageDropzone({
  value,
  onChange,
  onFile,
  label = "Image",
  hint = "Glissez-déposez une image ou cliquez pour parcourir (JPG, PNG, WebP — max 5 Mo).",
  className,
  previewClassName,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const applyFile = useCallback(
    (file: File | null) => {
      if (!file) return;
      setError(null);
      if (!file.type.startsWith("image/")) {
        setError("Format non pris en charge. Utilisez une image.");
        return;
      }
      if (file.size > MAX_BYTES) {
        setError("Image trop volumineuse (maximum 5 Mo).");
        return;
      }
      onFile?.(file);
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") onChange(reader.result);
      };
      reader.readAsDataURL(file);
    },
    [onChange, onFile],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      applyFile(file ?? null);
    },
    [applyFile],
  );

  const showPreview = value?.startsWith("data:") || value?.startsWith("http");

  return (
    <div className={className}>
      {label ? (
        <p className="mb-1.5 text-sm font-medium text-neutral-700">{label}</p>
      ) : null}
      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors",
          dragOver
            ? "border-nova-700 bg-nova-surface/80"
            : "border-neutral-200 bg-neutral-50/80 hover:border-nova-800/40 hover:bg-white",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="sr-only"
          onChange={(e) => applyFile(e.target.files?.[0] ?? null)}
        />
        {showPreview ? (
          <div
            className={cn(
              "relative h-28 w-full max-w-[200px] overflow-hidden rounded-lg ring-1 ring-neutral-200",
              previewClassName,
            )}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={value!} alt="" fill className="object-cover" unoptimized={value!.startsWith("data:")} />
            <button
              type="button"
              className="absolute right-1 top-1 rounded-full bg-black/55 p-1 text-white hover:bg-black/70"
              aria-label="Retirer l’image"
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
                setError(null);
              }}
            >
              <X className="size-3.5" />
            </button>
          </div>
        ) : (
          <>
            <div className="flex size-11 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-neutral-200">
              <Upload className="size-5 text-nova-800" />
            </div>
            <p className="text-sm font-medium text-neutral-800">Déposer l’image ici</p>
            <p className="flex items-center gap-1 text-xs text-neutral-500">
              <ImageIcon className="size-3.5" />
              ou cliquer pour choisir un fichier
            </p>
          </>
        )}
      </div>
      {hint ? <p className="mt-2 text-xs text-neutral-500">{hint}</p> : null}
      {error ? <p className="mt-2 text-xs font-medium text-red-600">{error}</p> : null}
      <div className="mt-3">
        <label className="mb-1 block text-xs font-medium text-neutral-500">URL (optionnel)</label>
        <input
          type="url"
          value={value?.startsWith("data:") ? "" : (value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://…"
          className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm outline-none focus:border-nova-700 focus:ring-2 focus:ring-nova-800/15"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    </div>
  );
}
