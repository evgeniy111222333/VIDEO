import { FORCES } from '../data/forces';
import { FACTION_DOSSIERS, SCENE_METADATA } from '../data/factionDossiers';
import { PLACES, type LonLat } from '../data/locations';
import { VIDEO_CONFIG, secondsToTimecode } from '../config/video';
import type { ActiveSceneState, HudBlock } from '../scenes/sceneTypes';

export interface HudHandlers {
  onTogglePlayback: () => void;
  onSeek: (seconds: number) => void;
}

export type HudProjector = (coord: LonLat) => { x: number; y: number };

export class HudController {
  private readonly container: HTMLElement;
  private readonly handlers: HudHandlers;
  private readonly project: HudProjector;

  constructor(container: HTMLElement, handlers: HudHandlers, project: HudProjector) {
    this.container = container;
    this.handlers = handlers;
    this.project = project;
    this.container.classList.add('hud');
    this.container.innerHTML = this.template();
    this.bindControls();
  }

  update(state: ActiveSceneState, paused: boolean): void {
    const localSeconds = state.absoluteTime - state.scene.start;
    this.container.dataset.tone = state.scene.tone;
    this.container.style.setProperty('--scene-bg', state.scene.palette.background);
    this.container.style.setProperty('--scene-fg', state.scene.palette.foreground);
    this.container.style.setProperty('--scene-accent', state.scene.palette.accent);
    this.container.style.setProperty('--scene-secondary', state.scene.palette.secondary);
    this.container.style.setProperty('--scene-danger', state.scene.palette.danger);
    this.container.style.setProperty('--scene-muted', state.scene.palette.muted);

    this.setText('[data-role="scene-title"]', state.scene.title);
    this.setText('[data-role="scene-time"]', state.scene.timeRange);
    this.setText('[data-role="timecode"]', secondsToTimecode(state.absoluteTime));
    this.setText('[data-role="total-time"]', secondsToTimecode(VIDEO_CONFIG.durationSeconds));
    this.setText('[data-role="shader"]', state.scene.shader);
    this.setText('[data-role="play-label"]', paused ? 'PLAY' : 'PAUSE');
    const meta = SCENE_METADATA[state.scene.id];
    if (meta) {
      this.setText('[data-role="lower-date"]', meta.date);
      this.setText('[data-role="lower-place"]', meta.place);
      this.setText('[data-role="lower-status"]', meta.status);
    }

    const progress = state.absoluteTime / VIDEO_CONFIG.durationSeconds;
    const sceneProgress = `${Math.round(state.sceneProgress * 100)}%`;
    this.container.style.setProperty('--global-progress', `${progress * 100}%`);
    this.container.style.setProperty('--scene-progress', sceneProgress);

    const scrubber = this.container.querySelector<HTMLInputElement>('[data-role="scrubber"]');
    if (scrubber && document.activeElement !== scrubber) {
      scrubber.value = String(state.absoluteTime);
    }

    this.renderCards(state.scene.hud.filter((block) => this.isBlockActive(block, localSeconds)));
    this.renderMapLabels(state);
    this.renderFactionDossiers(state);
  }

  private template(): string {
    return `
      <section class="hud-topbar">
        <div class="hud-brand">
          <span class="hud-kicker">HISTORY ON THE MAP</span>
          <strong>${VIDEO_CONFIG.title}</strong>
        </div>
        <div class="hud-status">
          <span data-role="timecode">00:00</span>
          <span class="hud-divider">/</span>
          <span data-role="total-time">26:00</span>
          <span class="hud-chip" data-role="shader">grain-vignette</span>
        </div>
      </section>
      <section class="hud-side">
        <div class="scene-meta">
          <span data-role="scene-time">0:00-1:30</span>
          <h1 data-role="scene-title">INTRO</h1>
          <div class="scene-progress"><i></i></div>
        </div>
        <div class="hud-cards" data-role="cards"></div>
      </section>
      <section class="hud-map-labels" data-role="map-labels"></section>
      <section class="documentary-lower">
        <div class="lower-meta">
          <span data-role="lower-date">ЛИСТОПАД 2023</span>
          <strong data-role="lower-place">КІДАЛЬ</strong>
          <small data-role="lower-status">операційна карта</small>
        </div>
        <div class="film-timeline">
          <div class="film-time-row">
            <span data-role="timecode">00:00</span>
            <span>${VIDEO_CONFIG.title}</span>
            <span data-role="total-time">26:00</span>
          </div>
          <div class="film-progress"><i></i></div>
          <input data-role="scrubber" type="range" min="0" max="${VIDEO_CONFIG.durationSeconds}" step="0.25" value="0" aria-label="Timeline scrubber" />
        </div>
        <div class="faction-dossiers" data-role="factions"></div>
        <button type="button" class="control-button" data-role="play-toggle" aria-label="Toggle playback">
          <span data-role="play-label">PLAY</span>
        </button>
      </section>
    `;
  }

  private bindControls(): void {
    this.container.querySelector('[data-role="play-toggle"]')?.addEventListener('click', () => {
      this.handlers.onTogglePlayback();
    });

    this.container.querySelector<HTMLInputElement>('[data-role="scrubber"]')?.addEventListener('input', (event) => {
      const target = event.target as HTMLInputElement;
      this.handlers.onSeek(Number(target.value));
    });
  }

  private renderCards(blocks: HudBlock[]): void {
    const cards = this.container.querySelector('[data-role="cards"]');
    if (!cards) {
      return;
    }

    cards.innerHTML = blocks
      .map((block) => {
        const force = block.force ? FORCES[block.force] : undefined;
        const color = force?.color ?? 'var(--scene-accent)';
        return `
          <article class="hud-card hud-card-${block.kind}" style="--block-color:${color}">
            ${block.eyebrow ? `<span class="card-eyebrow">${block.eyebrow}</span>` : ''}
            <h2>${block.title}</h2>
            <ul>
              ${block.lines.map((line) => `<li>${line}</li>`).join('')}
            </ul>
          </article>
        `;
      })
      .join('');
  }

  private renderMapLabels(state: ActiveSceneState): void {
    const labels = this.container.querySelector('[data-role="map-labels"]');
    if (!labels) {
      return;
    }

    const localSeconds = state.absoluteTime - state.scene.start;
    const visible = state.scene.markers
      .filter((marker) => localSeconds >= marker.at && localSeconds <= marker.at + marker.duration)
      .map((marker) => {
        const place = PLACES[marker.placeId];
        const force = FORCES[marker.force];
        const point = this.project(place.coord);
        const isOnscreen = point.x > -80 && point.y > -40 && point.x < window.innerWidth + 80 && point.y < window.innerHeight + 40;
        return `
          <span
            class="map-label ${isOnscreen ? '' : 'map-label-offscreen'}"
            style="--label-color:${force.color}; left:${Math.round(point.x)}px; top:${Math.round(point.y)}px"
          >
            ${marker.label ?? place.label}
          </span>
        `;
      });

    labels.innerHTML = visible.join('');
  }

  private renderFactionDossiers(state: ActiveSceneState): void {
    const container = this.container.querySelector('[data-role="factions"]');
    if (!container) {
      return;
    }

    const activeForces = new Set([
      ...(SCENE_METADATA[state.scene.id]?.forces ?? []),
      ...state.scene.markers.map((marker) => marker.force),
      ...state.scene.routes.map((route) => route.force),
      ...state.scene.effects.flatMap((effect) => (effect.force ? [effect.force] : []))
    ]);
    const dossiers = [...activeForces].slice(0, 4).map((forceId) => FACTION_DOSSIERS[forceId]);

    container.innerHTML = dossiers
      .map((dossier) => {
        const force = FORCES[dossier.id];
        return `
          <article class="faction-card" style="--faction-color:${force.color}">
            <img src="${dossier.asset}" alt="" />
            <div>
              <strong>${dossier.name}</strong>
              <span>${dossier.role}</span>
              <small>${dossier.status}</small>
            </div>
          </article>
        `;
      })
      .join('');
  }

  private isBlockActive(block: HudBlock, localSeconds: number): boolean {
    return localSeconds >= block.at && localSeconds <= block.at + block.duration;
  }

  private setText(selector: string, value: string): void {
    this.container.querySelectorAll(selector).forEach((element) => {
      element.textContent = value;
    });
  }
}
