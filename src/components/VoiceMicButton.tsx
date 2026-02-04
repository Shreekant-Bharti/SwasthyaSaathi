import type React from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

export function VoiceMicButton({
  isListening,
  disabled,
  onClick,
  className,
}: {
  isListening: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <Button
      type="button"
      variant={isListening ? "secondary" : "outline"}
      size="icon"
      disabled={disabled}
      onClick={onClick}
      aria-label={isListening ? "Stop listening" : "Start voice input"}
      className={cn("shrink-0", className)}
    >
      {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
    </Button>
  );
}
