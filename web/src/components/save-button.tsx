"use client";

import { useCallback, useSyncExternalStore } from "react";

import { isVerseSaved, toggleSavedVerse } from "@/lib/storage";

type SaveButtonVariant = "pill" | "icon" | "text";

const baseClasses =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border transition-colors";

const variantClasses: Record<SaveButtonVariant, string> = {
  pill: "border-gold-dim px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-gold hover:border-gold hover:bg-gold/10",
  icon: "size-11 border-border-soft bg-elevated text-base text-gold hover:border-gold-dim",
  text: "min-h-0 border-0 px-0 py-1 text-[10px] font-semibold tracking-[0.12em] text-muted hover:text-cream",
};

interface SaveButtonProps {
  refValue: string;
  variant?: SaveButtonVariant;
  className?: string;
  /** Fired after toggle so parent lists can re-sync. */
  onToggle?: (saved: boolean) => void;
}

export default function SaveButton({
  refValue,
  variant = "pill",
  className = "",
  onToggle,
}: SaveButtonProps) {
  // Syncs across sibling buttons and tabs via the custom event / storage.
  const saved = useSyncExternalStore(
    useCallback(
      (onStoreChange: () => void) => {
        window.addEventListener("vedora:saved-changed", onStoreChange);
        window.addEventListener("storage", onStoreChange);
        return () => {
          window.removeEventListener("vedora:saved-changed", onStoreChange);
          window.removeEventListener("storage", onStoreChange);
        };
      },
      [],
    ),
    useCallback(() => isVerseSaved(refValue), [refValue]),
    () => false,
  );

  const handleToggle = useCallback(() => {
    const next = toggleSavedVerse(refValue);
    window.dispatchEvent(new Event("vedora:saved-changed"));
    onToggle?.(next);
  }, [refValue, onToggle]);

  const label = saved ? `Remove verse ${refValue} from saved verses` : `Save verse ${refValue}`;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={label}
        aria-pressed={saved}
        className={`${baseClasses} ${variantClasses.icon} ${className}`}
      >
        <span aria-hidden="true" className={saved ? "text-saffron" : ""}>
          {saved ? "◆" : "◇"}
        </span>
      </button>
    );
  }

  if (variant === "text") {
    return (
      <button
        type="button"
        onClick={handleToggle}
        aria-label={label}
        aria-pressed={saved}
        className={`${baseClasses} ${variantClasses.text} ${className}`}
      >
        REMOVE
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      aria-pressed={saved}
      className={`${baseClasses} ${variantClasses.pill} ${saved ? "border-saffron bg-saffron/10" : ""} ${className}`}
    >
      <span aria-hidden="true" className={saved ? "text-saffron" : ""}>
        {saved ? "◆" : "◇"}
      </span>
      <span>{saved ? "SAVED" : "SAVE VERSE"}</span>
    </button>
  );
}
