import { gsap } from 'gsap';
import { VIDEO_CONFIG } from '../config/video';
import { getSceneAt, getSceneProgress, SCENES } from '../scenes/sceneManifest';
import type { ActiveSceneState } from '../scenes/sceneTypes';

export type TimelineUpdate = (state: ActiveSceneState) => void;

export class MasterTimeline {
  private readonly timeline: gsap.core.Timeline;
  private readonly playhead = { seconds: 0 };
  private readonly onUpdate: TimelineUpdate;

  constructor(onUpdate: TimelineUpdate) {
    this.onUpdate = onUpdate;
    this.timeline = gsap.timeline({
      paused: true,
      defaults: { ease: 'none' },
      onUpdate: () => this.emit()
    });

    for (const scene of SCENES) {
      this.timeline.addLabel(scene.id, scene.start);
    }

    this.timeline.to(this.playhead, {
      seconds: VIDEO_CONFIG.durationSeconds,
      duration: VIDEO_CONFIG.durationSeconds
    });
  }

  play(): void {
    this.timeline.play();
  }

  pause(): void {
    this.timeline.pause();
  }

  toggle(): void {
    if (this.timeline.paused()) {
      this.play();
    } else {
      this.pause();
    }
  }

  seek(seconds: number): void {
    const clamped = Math.min(VIDEO_CONFIG.durationSeconds, Math.max(0, seconds));
    this.timeline.seek(clamped, false);
    this.playhead.seconds = clamped;
    this.emit();
  }

  setProgress(progress: number): void {
    this.seek(progress * VIDEO_CONFIG.durationSeconds);
  }

  currentTime(): number {
    return this.playhead.seconds;
  }

  isPaused(): boolean {
    return this.timeline.paused();
  }

  private emit(): void {
    const absoluteTime = this.playhead.seconds;
    const scene = getSceneAt(absoluteTime);
    this.onUpdate({
      scene,
      sceneProgress: getSceneProgress(absoluteTime, scene),
      absoluteTime
    });
  }
}
