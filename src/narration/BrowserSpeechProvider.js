import { NarrationProvider } from './NarrationProvider.js';

export class BrowserSpeechProvider extends NarrationProvider {
  constructor(profile) { super(profile); this.volume = 0.9; this.currentUtterance = null; }
  setVolume(value) { this.volume = Math.max(0, Math.min(1, value)); }
  speak(text, options = {}) {
    if (!('speechSynthesis' in window)) return false;
    this.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = speechSynthesis.getVoices().filter(voice => voice.lang?.startsWith('en'));
    const preferred = this.profile.voiceKeywords || [];
    const alternate = options.speaker === 'expert' ? voices.filter(voice => preferred.some(word => voice.name.toLowerCase().includes(word))).at(-1) : null;
    utterance.voice = alternate || voices.find(voice => preferred.some(word => voice.name.toLowerCase().includes(word))) || voices.find(voice => voice.lang?.startsWith('en')) || null;
    utterance.rate = options.speaker === 'expert' ? Math.max(0.78, (this.profile.rate || 0.96) - 0.04) : this.profile.rate || 0.96;
    utterance.pitch = options.speaker === 'expert' ? Math.max(0.72, (this.profile.pitch || 1) - 0.08) : this.profile.pitch || 1;
    utterance.volume = this.volume;
    if (options.onEnd) utterance.onend = options.onEnd;
    this.currentUtterance = utterance;
    speechSynthesis.speak(utterance);
    return true;
  }
  cancel() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }
}
