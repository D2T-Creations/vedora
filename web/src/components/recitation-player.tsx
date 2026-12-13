"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { formatAudioTime, getChapterRecitationUrl } from "@/lib/audio";

interface RecitationPlayerProps {
  chapter: number;
}

/**
 * Chapter recitation playback, mirroring the mobile player policy:
 * URLs stay unset until licensed recordings are approved, so the
 * control renders a disabled state with a clear message.
 */
export default function RecitationPlayer({ chapter }: RecitationPlayerProps) {
  const url = getChapterRecitationUrl(chapter);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  // Pause when leaving the verse (route change / unmount).
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  // Pause when the tab is hidden, like app-background handling on mobile.
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        audioRef.current?.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !url) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setFailed(true);
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  }, [url]);

  const seek = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const audio = audioRef.current;
      if (!audio) return;
      const next = Number(event.target.value);
      audio.currentTime = next;
      setCurrentTime(next);
    },
    [],
  );

  if (!url) {
    return (
      <section
        aria-label="Chapter recitation audio"
        className="rounded-2xl border border-border-soft bg-surface p-5"
      >
        <p className="text-[10px] font-semibold tracking-[0.16em] text-saffron">
          RECITATION AUDIO
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">
          Chapter {chapter} recitation will appear here once licensed recordings
          are approved. The text remains fully readable below.
        </p>
        <p className="mt-2 text-xs text-faint">
          Configure <code className="text-gold">NEXT_PUBLIC_GITA_AUDIO_BASE_URL</code>{" "}
          with verified chapter-1.mp3 … chapter-18.mp3 files to enable playback.
        </p>
      </section>
    );
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      aria-label="Chapter recitation audio"
      className="rounded-2xl border border-border-soft bg-surface p-5"
    >
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => void toggle()}
          aria-label={playing ? "Pause recitation" : "Play chapter recitation"}
          className="inline-flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-saffron text-lg text-bg transition-transform hover:scale-105"
        >
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-saffron">
            RECITATION AUDIO
          </p>
          <p className="mt-1 text-sm text-cream">
            Chapter {chapter} ·{" "}
            {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
          </p>
          {failed && (
            <p role="alert" className="mt-1 text-xs text-saffron">
              Audio could not be played. The text remains available.
            </p>
          )}
        </div>
      </div>

      <label className="mt-4 block">
        <span className="sr-only">Seek within chapter {chapter} recitation</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={seek}
          aria-valuetext={`${formatAudioTime(currentTime)} of ${formatAudioTime(duration)}`}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-border-soft accent-saffron"
          style={{
            background: `linear-gradient(to right, #e9a23b ${progress}%, #29344a ${progress}%)`,
          }}
        />
      </label>

      <audio
        ref={audioRef}
        src={url}
        preload="none"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
      />
    </section>
  );
}
