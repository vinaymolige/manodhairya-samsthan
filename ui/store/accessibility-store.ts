export type AccessibilityStore = {
  fontScale: number;
  highContrast: boolean;
  reducedMotion: boolean;
  speakEnabled: boolean;
};

export const accessibilityDefaults: AccessibilityStore = {
  fontScale: 1,
  highContrast: false,
  reducedMotion: false,
  speakEnabled: false
};

