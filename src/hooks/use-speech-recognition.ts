import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// NOTE: The Web Speech API is not typed consistently across TS DOM libs.
// We intentionally keep the recognition object loosely typed to avoid build-time issues.
type SpeechRecognitionCtor = new () => any;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export type SpeechResult = {
  text: string;
  confidence?: number;
};

export function useSpeechRecognition(options?: { lang?: string }) {
  const recognitionRef = useRef<any | null>(null);
  const [isSupported] = useState(() => !!getSpeechRecognitionCtor());
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SpeechResult | null>(null);

  const lang = options?.lang ?? "en-IN";

  const ensureRecognition = useCallback(() => {
    if (recognitionRef.current) return recognitionRef.current;
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return null;

    const rec = new Ctor();
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.lang = lang;

    rec.onstart = () => {
      setIsListening(true);
      setError(null);
    };
    rec.onend = () => {
      setIsListening(false);
    };
    rec.onerror = (e: any) => {
      setError(e?.error || "Speech recognition error");
    };
    rec.onresult = (e: any) => {
      const alt = e.results?.[0]?.[0];
      const text = (alt?.transcript ?? "").trim();
      const confidence = alt?.confidence;
      if (text) setResult({ text, confidence });
    };

    recognitionRef.current = rec;
    return rec;
  }, [lang]);

  useEffect(() => {
    // Keep lang in sync if it changes.
    if (recognitionRef.current) recognitionRef.current.lang = lang;
  }, [lang]);

  const start = useCallback(async () => {
    setError(null);
    setResult(null);

    if (isListening) {
      // Avoid start() re-entrancy crashes.
      try {
        recognitionRef.current?.stop?.();
      } catch {
        // ignore
      }
      return;
    }

    if (!navigator.onLine) {
      setError("This feature needs internet connection.");
      return;
    }

    if (!isSupported) {
      setError("Speech recognition is not supported in this browser.");
      return;
    }

    // Explainable permission UX: request mic access first.
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setError("Microphone access is required for voice input.");
      return;
    }

    const rec = ensureRecognition();
    if (!rec) {
      setError("Speech recognition is not available.");
      return;
    }

    try {
      // Reset any previous session cleanly.
      try {
        rec.abort?.();
      } catch {
        // ignore
      }
      rec.start();
    } catch {
      // Some browsers throw if start() is called twice quickly.
      setError("Could not start listening. Please try again.");
    }
  }, [ensureRecognition, isSupported, isListening]);

  const stop = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
    setResult(null);
  }, []);

  return useMemo(
    () => ({ isSupported, isListening, error, result, start, stop, reset }),
    [isSupported, isListening, error, result, start, stop, reset],
  );
}
