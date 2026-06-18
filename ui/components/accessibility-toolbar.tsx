"use client";

import { Accessibility, Contrast, MessageCircleMore, TextCursorInput, Volume2, Minus, Plus } from "lucide-react";
import { useAccessibility } from "@/components/providers";
import { Button, Card } from "@/components/ui";

export function AccessibilityToolbar() {
  const { fontScale, setFontScale, highContrast, setHighContrast, speakEnabled, setSpeakEnabled } = useAccessibility();

  const speakPage = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const text = document.body.innerText.slice(0, 1200);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <Card
      id="accessibility-panel"
      className="sticky top-4 z-30 flex flex-col gap-3 border-primary/20 bg-background/95 p-4 backdrop-blur"
      aria-label="Accessibility controls"
    >
      <div className="flex items-center gap-2">
        <Accessibility className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 className="text-base font-semibold">Accessibility</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setFontScale(Math.max(0.9, +(fontScale - 0.1).toFixed(1)))}>
          <Minus className="h-4 w-4" /> Smaller
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={() => setFontScale(Math.min(1.4, +(fontScale + 0.1).toFixed(1)))}>
          <Plus className="h-4 w-4" /> Larger
        </Button>
        <Button type="button" variant={highContrast ? "default" : "outline"} size="sm" onClick={() => setHighContrast(!highContrast)}>
          <Contrast className="h-4 w-4" /> High contrast
        </Button>
        <Button type="button" variant={speakEnabled ? "default" : "outline"} size="sm" onClick={() => setSpeakEnabled(!speakEnabled)}>
          <Volume2 className="h-4 w-4" /> Voice helper
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={speakPage}>
          <MessageCircleMore className="h-4 w-4" /> Read page
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Keyboard shortcuts: Alt+1 skip to content, Alt+2 open this panel, Alt+3 toggle contrast, Alt+4 speak page.
      </p>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <TextCursorInput className="h-4 w-4" aria-hidden="true" /> Large text support is active at {Math.round(fontScale * 100)}%.
      </div>
    </Card>
  );
}
