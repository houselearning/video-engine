export class PlayerController {
  constructor({clock,renderer,document,subtitleTrack,narration,onState,mixer}) {
    this.clock=clock; this.renderer=renderer; this.document=document; this.subtitleTrack=subtitleTrack; this.narration=narration; this.onState=onState; this.options={mixer}; this.frame=null; this.lastScene=-1;
  }
  play(){if(this.clock.time>=this.document.duration)this.clock.seek(0);this.clock.play();this.options?.analytics?.play(this.clock.time);this.start();}
  pause(){this.clock.pause();this.narration.cancel();this.options?.analytics?.pause(this.clock.time);this.emit();}
  seek(seconds){this.clock.seek(seconds);this.narration.cancel();this.options?.analytics?.seek(seconds);this.emit();this.render();}
  toggle(){this.clock.running?this.pause():this.play();}
  start(){if(this.frame)return;const loop=(timestamp)=>{const time=this.clock.tick(timestamp);this.render(time);if(this.clock.running)this.frame=requestAnimationFrame(loop);else{this.frame=null;this.emit();}};this.frame=requestAnimationFrame(loop);}
  render(time=this.clock.time){const state=this.document.sceneAtTime(time);if(state.index!==this.lastScene){this.lastScene=state.index;this.narration.speak(state.scene.narration,{sceneIndex:state.index,sceneTime:state.sceneTime,speaker:state.scene.speaker,mixer:this.options?.mixer});this.options?.mixer?.tone?.(320+state.index*70,0.09);this.options?.analytics?.scene(state.index,state.scene.id);}if(time>=this.document.duration && this.options?.analytics?.complete){this.options.analytics.complete(this.document.duration);}this.renderer.render(this.document,time);this.emit(time,this.subtitleTrack.at(time));}
  emit(time=this.clock.time,subtitle=this.subtitleTrack.at(time)){this.onState?.({time,running:this.clock.running,subtitle});}
  destroy(){if(this.frame)cancelAnimationFrame(this.frame);this.narration.cancel();}
}
