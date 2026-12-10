"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { isSpeechSupported, listenOnce } from "@/lib/speech";

interface VoiceButtonProps {
  /** Распознанная фраза. */
  onText: (text: string) => void;
  /** Подсказка под кнопкой: что сказать. */
  example: string;
}

const noopSubscribe = () => () => {};

/** Кнопка «Сказать голосом»: слушает одну фразу и отдаёт текст. */
export function VoiceButton({ onText, example }: VoiceButtonProps) {
  const supported = useSyncExternalStore(noopSubscribe, isSpeechSupported, () => false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  if (!supported) return null;

  function toggle() {
    if (listening) {
      stopRef.current?.();
      return;
    }
    setError(null);
    setListening(true);
    stopRef.current = listenOnce({
      onText,
      onError: setError,
      onEnd: () => setListening(false),
    });
  }

  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={listening}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors ${
          listening
            ? "animate-pulse border-accent bg-accent text-accent-foreground"
            : "border-accent text-accent hover:bg-accent-soft"
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </svg>
        {listening ? "Слушаю… нажмите, чтобы остановить" : "Сказать голосом"}
      </button>
      <p className={`text-xs ${error ? "text-danger" : "text-muted"}`}>
        {error ?? example}
      </p>
    </div>
  );
}
