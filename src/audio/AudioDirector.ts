import { Howl } from 'howler';
import type { ActiveSceneState } from '../scenes/sceneTypes';

export class AudioDirector {
  private readonly enabled = import.meta.env.VITE_ENABLE_AUDIO === 'true';
  private readonly beds = new Map<string, Howl>();
  private activeBed?: string;

  sync(state: ActiveSceneState): void {
    if (!this.enabled) {
      return;
    }

    if (this.activeBed === state.scene.audioBed) {
      return;
    }

    this.stopActiveBed();
    this.activeBed = state.scene.audioBed;
    const bed = this.getBed(state.scene.audioBed);
    bed.fade(0, 0.55, 900);
    bed.play();
  }

  pause(): void {
    if (!this.enabled) {
      return;
    }

    for (const bed of this.beds.values()) {
      bed.pause();
    }
  }

  resume(): void {
    if (!this.enabled || !this.activeBed) {
      return;
    }

    this.getBed(this.activeBed).play();
  }

  private stopActiveBed(): void {
    if (!this.activeBed) {
      return;
    }

    const bed = this.beds.get(this.activeBed);
    if (bed) {
      bed.fade(bed.volume(), 0, 650);
      window.setTimeout(() => bed.stop(), 700);
    }
  }

  private getBed(id: string): Howl {
    const existing = this.beds.get(id);
    if (existing) {
      return existing;
    }

    const bed = new Howl({
      src: [`/assets/audio/${id}.mp3`, `/assets/audio/${id}.wav`],
      loop: true,
      html5: true,
      volume: 0
    });
    this.beds.set(id, bed);
    return bed;
  }
}
