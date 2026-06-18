export const accessibilityShortcuts = [
  { keys: "Alt+1", action: "Go to main content" },
  { keys: "Alt+2", action: "Open accessibility settings" },
  { keys: "Alt+3", action: "Toggle contrast mode" },
  { keys: "Alt+4", action: "Speak page content" }
];

export const contrastThemeClass = (enabled: boolean) => (enabled ? "contrast-more" : "");

