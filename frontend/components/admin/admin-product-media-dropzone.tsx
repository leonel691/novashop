"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Eye, GripVertical, ImagePlus, Star, Trash2, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif";
const MAX_SIZE_MB = 5;

export type ProductMediaItem = {
  id: string;
  preview: string;
  name: string;
  source: "file" | "url";
};

type Props = {
  items: ProductMediaItem[];
  onChange: (items: ProductMediaItem[]) => void;
};

function makeId() {
  return crypto.randomUUID();
}

function fileToItem(file: File): ProductMediaItem | null {
  if (!file.type.startsWith("image/")) return null;
  if (file.size > MAX_SIZE_MB * 1024 * 1024) return null;
  return {
    id: makeId(),
    preview: URL.createObjectURL(file),
    name: file.name,
    source: "file",
  };
}

export function AdminProductMediaDropzone({ items, onChange }: Props) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dropTarget, setDropTarget] = useState<number | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const previewItem = items[previewIndex] ?? items[0] ?? null;

  useEffect(() => {
    if (items.length === 0) {
      setPreviewIndex(0);
      return;
    }
    if (previewIndex >= items.length) setPreviewIndex(0);
  }, [items, previewIndex]);

  const revokeFileUrls = useCallback((list: ProductMediaItem[]) => {
    list.filter((i) => i.source === "file").forEach((i) => URL.revokeObjectURL(i.preview));
  }, []);

  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(() => {
    return () => revokeFileUrls(itemsRef.current);
  }, [revokeFileUrls]);

  function addFiles(files: FileList | File[]) {
    setError(null);
    const next = [...items];
    let rejected = 0;

    for (const file of Array.from(files)) {
      const item = fileToItem(file);
      if (!item) {
        rejected++;
        continue;
      }
      next.push(item);
    }

    if (rejected > 0) {
      setError(
        `${rejected} fichier(s) ignoré(s). Formats acceptés : JPG, PNG, WEBP, GIF — max ${MAX_SIZE_MB} Mo.`,
      );
    }

    if (next.length !== items.length) {
      const firstNewIndex = items.length;
      onChange(next);
      setPreviewIndex(firstNewIndex);
    }
  }

  function removeAt(index: number) {
    const removed = items[index];
    if (removed?.source === "file") URL.revokeObjectURL(removed.preview);
    const next = items.filter((_, i) => i !== index);
    onChange(next);
    if (previewIndex >= next.length) setPreviewIndex(Math.max(0, next.length - 1));
    else if (previewIndex > index) setPreviewIndex(previewIndex - 1);
  }

  function reorder(from: number, to: number) {
    if (from === to) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
    setPreviewIndex((current) => {
      if (current === from) return to;
      if (from < current && to >= current) return current - 1;
      if (from > current && to <= current) return current + 1;
      return current;
    });
  }

  function onZoneDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
      return;
    }
    const url = e.dataTransfer.getData("text/uri-list").trim();
    if (url && /^https?:\/\//i.test(url)) {
      const next = [
        ...items,
        { id: makeId(), preview: url, name: "Image URL", source: "url" as const },
      ];
      onChange(next);
      setPreviewIndex(next.length - 1);
    }
  }

  const hasItems = items.length > 0;

  return (
    <div className="space-y-4">
      {previewItem ? (
        <div className="overflow-hidden rounded-2xl ring-1 ring-black/5">
          <div className="flex items-center justify-between gap-2 border-b border-neutral-100 bg-neutral-50 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <Eye className="size-4 shrink-0 text-nova-800" />
              <p className="truncate text-xs font-semibold text-neutral-800">Aperçu</p>
              {previewIndex === 0 ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-nova-gold px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neutral-900">
                  <Star className="size-3 fill-current" />
                  Principale
                </span>
              ) : null}
            </div>
            <p className="truncate text-[11px] text-neutral-500">{previewItem.name}</p>
          </div>
          <div className="relative aspect-[4/3] bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewItem.preview}
              alt={`Aperçu — ${previewItem.name}`}
              className="size-full object-contain"
            />
          </div>
        </div>
      ) : null}

      <div
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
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
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(false);
        }}
        onDrop={onZoneDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all",
          hasItems ? "min-h-[120px] py-6" : "min-h-[220px]",
          dragOver
            ? "border-nova-700 bg-nova-surface scale-[1.01] shadow-inner"
            : "border-neutral-200 bg-neutral-50/80 hover:border-nova-700/50 hover:bg-nova-surface/40",
        )}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={ACCEPT}
          multiple
          className="sr-only"
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div
          className={cn(
            "mb-4 flex items-center justify-center rounded-2xl transition-colors",
            hasItems ? "size-10" : "size-14",
            dragOver ? "bg-nova-800 text-white" : "bg-white text-nova-800 shadow-sm ring-1 ring-black/5",
          )}
        >
          {dragOver ? <Upload className={hasItems ? "size-5" : "size-7"} /> : <ImagePlus className={hasItems ? "size-5" : "size-7"} />}
        </div>
        <p className={cn("font-semibold text-neutral-900", hasItems ? "text-xs" : "text-sm")}>
          {dragOver ? "Relâchez pour ajouter" : hasItems ? "Ajouter d'autres images" : "Glissez-déposez vos images ici"}
        </p>
        {!hasItems ? (
          <p className="mt-1 max-w-xs text-xs text-neutral-500">
            ou cliquez pour parcourir — JPG, PNG, WEBP, GIF · {MAX_SIZE_MB} Mo max par fichier
          </p>
        ) : null}
        <span
          className={cn(
            "mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-nova-800 ring-1 ring-nova-800/15",
            hasItems && "mt-2",
          )}
        >
          <Upload className="size-3.5" />
          Choisir des fichiers
        </span>
      </div>

      {error ? (
        <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900 ring-1 ring-amber-200/80">
          {error}
        </p>
      ) : null}

      {items.length > 0 ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Galerie ({items.length})
            </p>
            <p className="text-xs text-neutral-500">Cliquez pour l’aperçu · glissez pour réordonner</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map((item, index) => (
              <li
                key={item.id}
                draggable
                onClick={() => setPreviewIndex(index)}
                onDragStart={() => setDragIndex(index)}
                onDragEnd={() => {
                  setDragIndex(null);
                  setDropTarget(null);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDropTarget(index);
                }}
                onDragLeave={() => setDropTarget(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  if (dragIndex !== null) reorder(dragIndex, index);
                  setDragIndex(null);
                  setDropTarget(null);
                }}
                className={cn(
                  "group relative aspect-square cursor-pointer overflow-hidden rounded-xl ring-1 ring-black/5 transition-all",
                  previewIndex === index && "ring-2 ring-nova-700 ring-offset-2",
                  dragIndex === index && "opacity-40",
                  dropTarget === index && dragIndex !== null && "ring-2 ring-nova-700 ring-offset-2",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.preview} alt={item.name} className="size-full object-cover" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-1 bg-gradient-to-b from-black/50 to-transparent p-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                      index === 0 ? "bg-nova-gold text-neutral-900" : "bg-white/90 text-neutral-700",
                    )}
                  >
                    {index === 0 ? (
                      <>
                        <Star className="size-3 fill-current" />
                        Principale
                      </>
                    ) : (
                      `#${index + 1}`
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeAt(index);
                    }}
                    className="flex size-7 items-center justify-center rounded-lg bg-white/90 text-neutral-700 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100"
                    aria-label={`Supprimer ${item.name}`}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 flex cursor-grab items-center gap-1 rounded-md bg-white/90 px-1.5 py-1 text-[10px] font-medium text-neutral-600 opacity-0 transition group-hover:opacity-100 active:cursor-grabbing">
                  <GripVertical className="size-3.5" />
                  Déplacer
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-center text-xs text-neutral-400">
          Aucune image — ajoutez au moins une visuelle pour le catalogue.
        </p>
      )}
    </div>
  );
}
