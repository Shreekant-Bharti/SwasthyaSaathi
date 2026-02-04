import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useAppState } from "@/hooks/use-app-state";
import { t } from "@/i18n/strings";
import { useLocation, useNavigate } from "react-router-dom";

export function BackArrowButton({ fallbackTo = "/dashboard" }: { fallbackTo?: string }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { language } = useAppState();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="h-8 w-8"
      aria-label={t(language, "common.back")}
      onClick={() => {
        // React Router uses key === "default" for the initial entry.
        if (location.key === "default") navigate(fallbackTo);
        else navigate(-1);
      }}
    >
      <ArrowLeft className="h-4 w-4" />
    </Button>
  );
}
