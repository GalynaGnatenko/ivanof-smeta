/**
 * Распознавание речи встроенными средствами браузера (бесплатно).
 * Работает в Chrome на Android и в Safari на iPhone; в других браузерах может не быть.
 */

interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type RecognitionConstructor = new () => Recognition;

function getConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function isSpeechSupported(): boolean {
  return getConstructor() !== null;
}

interface ListenHandlers {
  onText: (text: string) => void;
  onError: (message: string) => void;
  onEnd: () => void;
}

/** Слушает одну фразу на русском. Возвращает функцию «остановить». */
export function listenOnce({ onText, onError, onEnd }: ListenHandlers): () => void {
  const Ctor = getConstructor();
  if (!Ctor) {
    onError("Этот браузер не умеет распознавать речь. Используйте микрофон на клавиатуре.");
    onEnd();
    return () => {};
  }
  const recognition = new Ctor();
  recognition.lang = "ru-RU";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = (event) => {
    const text = event.results[0]?.[0]?.transcript ?? "";
    if (text.trim()) onText(text.trim());
  };
  recognition.onerror = (event) => {
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      onError("Нет доступа к микрофону. Разрешите его в настройках браузера для этого сайта.");
    } else if (event.error === "no-speech") {
      onError("Ничего не услышала. Нажмите и скажите ещё раз.");
    } else if (event.error !== "aborted") {
      onError("Не получилось распознать. Попробуйте ещё раз.");
    }
  };
  recognition.onend = onEnd;
  recognition.start();
  return () => recognition.stop();
}
