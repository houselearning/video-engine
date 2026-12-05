export class LessonAnalytics {
  constructor(demoKey) {
    this.demoKey = demoKey;
    this.sessionId = crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    this.startedAt = Date.now();
  }

  track(name, detail = {}) {
    const event = {
      name,
      demo: this.demoKey,
      sessionId: this.sessionId,
      timestamp: new Date().toISOString(),
      ...detail,
    };
    try {
      const key = 'houselearning-video-analytics-v1';
      const stored = JSON.parse(localStorage.getItem(key) || '[]');
      stored.push(event);
      localStorage.setItem(key, JSON.stringify(stored.slice(-500)));
    } catch (_) {}
    window.dispatchEvent(new CustomEvent('houselearning-video-analytics', { detail: event }));
  }

  scene(index, title) {
    this.track('scene_view', { sceneIndex: index, sceneTitle: title });
  }

  play(time) {
    this.track('play', { time: Math.round(time) });
  }

  pause(time) {
    this.track('pause', { time: Math.round(time) });
  }

  seek(time) {
    this.track('seek', { time: Math.round(time) });
  }

  complete(duration) {
    this.track('complete', { durationSeconds: duration, elapsedSeconds: Math.round((Date.now() - this.startedAt) / 1000) });
  }

  export(format) {
    this.track('export', { format });
  }
}
