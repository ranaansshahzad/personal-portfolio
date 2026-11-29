import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Theme state: 'dark' or 'light'
  private themeSignal = signal<'dark' | 'light'>('dark');
  
  // Public readonly theme signal
  readonly theme = this.themeSignal.asReadonly();

  // Glass transparency: 0 = most frosted/opaque, 100 = clearest. 50 is the designed default.
  static readonly DEFAULT_TRANSPARENCY = 50;
  private transparencySignal = signal<number>(ThemeService.DEFAULT_TRANSPARENCY);
  readonly transparency = this.transparencySignal.asReadonly();

  constructor() {
    this.initializeTheme();
    this.initializeTransparency();
  }

  private initializeTransparency() {
    let saved: number | null = null;
    try {
      const raw = localStorage.getItem('portfolio-glass-transparency');
      saved = raw !== null ? Number(raw) : null;
    } catch {
      saved = null;
    }
    this.setTransparency(saved !== null && !isNaN(saved) ? saved : ThemeService.DEFAULT_TRANSPARENCY, false);
  }

  setTransparency(value: number, persist = true) {
    const v = Math.min(100, Math.max(0, Math.round(value)));
    this.transparencySignal.set(v);

    // Exponential mapping keeps the slider feeling even: 0 -> 4x tint, 50 -> 1x, 100 -> 0.25x
    const tint = Math.pow(2, (ThemeService.DEFAULT_TRANSPARENCY - v) / 25);
    const blur = Math.sqrt(tint);
    if (typeof document !== 'undefined') {
      const root = document.documentElement.style;
      root.setProperty('--glass-k', tint.toFixed(3));
      root.setProperty('--glass-blur-k', blur.toFixed(3));
    }

    if (persist) {
      try {
        localStorage.setItem('portfolio-glass-transparency', String(v));
      } catch {
        // storage unavailable (private mode etc.) - setting still applies for this visit
      }
    }
  }

  resetTransparency() {
    this.setTransparency(ThemeService.DEFAULT_TRANSPARENCY);
  }

  private initializeTheme() {
    // Check localStorage or fallback to system preference (but default to dark as requested)
    const savedTheme = localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null;
    
    if (savedTheme) {
      this.setTheme(savedTheme);
    } else {
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      this.setTheme(prefersLight ? 'light' : 'dark');
    }
  }

  setTheme(theme: 'dark' | 'light') {
    this.themeSignal.set(theme);
    localStorage.setItem('portfolio-theme', theme);
    this.applyThemeToDOM(theme);
  }

  toggleTheme() {
    const nextTheme = this.themeSignal() === 'dark' ? 'light' : 'dark';
    this.setTheme(nextTheme);
  }

  private applyThemeToDOM(theme: 'dark' | 'light') {
    if (typeof document !== 'undefined') {
      if (theme === 'light') {
        document.body.classList.add('light-theme');
      } else {
        document.body.classList.remove('light-theme');
      }
    }
  }
}
