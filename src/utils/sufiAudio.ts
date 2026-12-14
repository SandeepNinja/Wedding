// Audio controller for the user's attached Wedding Nasheed track
// Automatically starts playback on page entry (with seamless first-tap unlock if
// the browser blocks unmuted autoplay) and respects manual Mute from the top bar.

import { withBase } from '../data/weddingData';

export const WEDDING_AUDIO_SRC = withBase(
  'assets/aistudio/WhatsApp_Audio_2026-12-11_at_4.31.17_PM_af8e52dd.mpeg'
);

class WeddingAudioController {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private listeners = new Set<(playing: boolean) => void>();
  private userMuted = false;
  private unlockBound = false;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio(WEDDING_AUDIO_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;

      el.addEventListener('play', () => this.notify(true));
      el.addEventListener('pause', () => this.notify(false));
      el.addEventListener('ended', () => this.notify(false));

      this.audio = el;
    }
    return this.audio;
  }

  private notify(playing: boolean): void {
    this.listeners.forEach((cb) => cb(playing));
  }

  public subscribe(listener: (playing: boolean) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public isPlaying(): boolean {
    return Boolean(this.audio && !this.audio.paused);
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private readonly handleFirstInteraction = () => {
    this.removeUnlockListeners();
    if (!this.userMuted && !this.isPlaying()) {
      void this.play();
    }
  };

  private addUnlockListeners(): void {
    if (this.unlockBound) return;
    this.unlockBound = true;
    const events: (keyof WindowEventMap)[] = ['pointerdown', 'touchstart', 'click', 'keydown'];
    events.forEach((evt) => {
      window.addEventListener(evt, this.handleFirstInteraction, { passive: true, capture: true });
    });
  }

  private removeUnlockListeners(): void {
    if (!this.unlockBound) return;
    this.unlockBound = false;
    const events: (keyof WindowEventMap)[] = ['pointerdown', 'touchstart', 'click', 'keydown'];
    events.forEach((evt) => {
      window.removeEventListener(evt, this.handleFirstInteraction, true);
    });
  }

  /**
   * Attempts immediate autoplay when the guest enters the invitation.
   * If browser autoplay policy blocks initial unmuted playback, starts smoothly
   * on the very first touch/click anywhere unless the user explicitly muted.
   */
  public async attemptAutoPlay(): Promise<boolean> {
    if (this.userMuted) return false;
    const started = await this.play();
    if (!started && !this.userMuted) {
      this.addUnlockListeners();
    }
    return started;
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying()) {
      this.userMuted = true;
      this.removeUnlockListeners();
      this.pause();
      return false;
    }
    this.userMuted = false;
    this.removeUnlockListeners();
    return this.play();
  }

  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    this.clearFade();

    try {
      audio.volume = 0.08;
      await audio.play();
      this.removeUnlockListeners();

      // Smooth fade-in to comfortable volume (0.78)
      this.fadeTimer = window.setInterval(() => {
        if (!this.audio || this.audio.paused) {
          this.clearFade();
          return;
        }
        const nextVol = Math.min(0.78, this.audio.volume + 0.06);
        this.audio.volume = nextVol;
        if (nextVol >= 0.78) {
          this.clearFade();
        }
      }, 60);

      return true;
    } catch {
      this.notify(false);
      return false;
    }
  }

  public pause(): void {
    if (!this.audio) return;
    this.clearFade();

    const el = this.audio;
    this.fadeTimer = window.setInterval(() => {
      const nextVol = Math.max(0, el.volume - 0.12);
      el.volume = nextVol;
      if (nextVol <= 0.01) {
        this.clearFade();
        el.pause();
      }
    }, 35);
  }

  public stop(): void {
    this.removeUnlockListeners();
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }
}

export const sufiAudio = new WeddingAudioController();
