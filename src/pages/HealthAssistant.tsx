import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { VoiceMicButton } from "@/components/VoiceMicButton";
import { BackArrowButton } from "@/components/BackArrowButton";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { getHealthDemoResponse, isEmergencyCommand } from "@/lib/voice-logic";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function HealthAssistant() {
  const navigate = useNavigate();
  const location = useLocation();
  const speech = useSpeechRecognition({ lang: "en-IN" });
  const { language } = useAppState();

  const [input, setInput] = useState("");
  const [recognized, setRecognized] = useState<string>("");
  const [submittedText, setSubmittedText] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState<string>("");

  const flash = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(""), 2200);
  };

  useEffect(() => {
    const seed = (location.state as { seedText?: string } | null)?.seedText;
    if (seed) {
      setInput(seed);
      setRecognized(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const text = speech.result?.text;
    if (!text) return;
    setInput(text);
    setRecognized(text);
    flash(t(language, "assistant.flash.recognized"));
    if (isEmergencyCommand(text)) {
      navigate("/emergency", { state: { autoTrigger: true, reason: "voice", transcript: text } });
    }
  }, [speech.result?.text, navigate, language]);

  const response = useMemo(() => {
    if (!submittedText.trim()) return null;
    return getHealthDemoResponse(submittedText);
  }, [submittedText]);

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-start gap-2">
          <BackArrowButton />
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight">{t(language, "assistant.title")}</h1>
            <p className="text-muted-foreground">{t(language, "assistant.subtitle")}</p>
          </div>
        </div>
      </header>

      {speech.isListening ? <div className="text-sm text-muted-foreground">{t(language, "assistant.listening")}</div> : null}

      <Card>
        <CardHeader>
          <CardTitle>{t(language, "assistant.card.title")}</CardTitle>
          <CardDescription>{t(language, "assistant.card.desc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!recognized && !input ? (
            <div className="text-sm text-muted-foreground">{t(language, "assistant.empty_hint")}</div>
          ) : null}

          <div className="flex items-stretch gap-2">
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t(language, "assistant.placeholder")} />
            <VoiceMicButton
              isListening={speech.isListening}
              onClick={() => (speech.isListening ? speech.stop() : speech.start())}
              disabled={!speech.isSupported}
              className="h-12 w-12 rounded-full"
            />
          </div>

          {speech.error ? <div className="text-sm text-destructive">{speech.error}</div> : null}
          {isAnalyzing ? <div className="text-sm text-muted-foreground">{t(language, "assistant.analyzing")}</div> : null}
          {feedback ? <div className="text-sm text-muted-foreground">{feedback}</div> : null}
          {recognized ? (
            <div className="text-sm">
              <span className="text-muted-foreground">{t(language, "assistant.recognized_label")}</span>{" "}
              <span className="font-medium">{recognized}</span>
            </div>
          ) : null}

          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              type="button"
              className="h-12"
              onClick={() => {
                if (!input.trim()) return;
                if (isEmergencyCommand(input)) {
                  navigate("/emergency", { state: { autoTrigger: true, reason: "text", transcript: input } });
                  return;
                }
                setIsAnalyzing(true);
                window.setTimeout(() => {
                  setSubmittedText(input);
                  setIsAnalyzing(false);
                    flash(t(language, "assistant.flash.generated"));
                }, 550);
              }}
            >
                {t(language, "assistant.get_guidance")}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12"
              onClick={() => {
                setInput("");
                setRecognized("");
                setSubmittedText("");
                setIsAnalyzing(false);
                setFeedback("");
                speech.reset();
              }}
            >
              {t(language, "assistant.clear")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {response ? (
        <Card>
          <CardHeader>
            <CardTitle>{t(language, "assistant.response")}</CardTitle>
            <CardDescription>
              <span className="text-muted-foreground">{t(language, "assistant.risk_level")}</span>{" "}
              <span className="font-medium">{response.risk}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="font-medium">{response.title}</div>
            <div className="text-muted-foreground">{response.advice}</div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
