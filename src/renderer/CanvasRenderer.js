import { PythagoreanScene } from '../scenes/PythagoreanScene.js';
import { CellScene } from '../scenes/CellScene.js';
import { NewtonScene } from '../scenes/NewtonScene.js';
import { ProceduralScene } from '../scenes/ProceduralScene.js';

export class CanvasRenderer {
  cameraZoom=1;
  transitionPreset='cinematic';
  setCameraZoom(value){this.cameraZoom=Math.max(.8,Math.min(1.25,value));}
  setTransitionPreset(value){this.transitionPreset=['cinematic','crossfade','cut'].includes(value)?value:'cinematic';}
  constructor(canvas,sceneType='pythagorean') { this.canvas=canvas; this.context=canvas.getContext('2d',{alpha:false}); this.setScene(sceneType); this.resizeObserver=new ResizeObserver(()=>this.resize()); this.resizeObserver.observe(canvas); this.resize(); }
  setScene(sceneType, meta = {}){
    if(sceneType==='cell') this.scene=new CellScene();
    else if(sceneType==='newton') this.scene=new NewtonScene();
    else if(sceneType==='pythagorean') this.scene=new PythagoreanScene();
    else { this.scene=new ProceduralScene(meta.accent); }
  }
  resize(){const rect=this.canvas.getBoundingClientRect();const ratio=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.max(320,Math.round(rect.width*ratio));this.canvas.height=Math.max(180,Math.round(rect.height*ratio));this.context.setTransform(ratio,0,0,ratio,0,0);}
  render(document, time){const state=document.sceneAtTime(time);if(this.scene?.render?.length>=6 && typeof this.scene.setAccent==='function') this.scene.setAccent(document.accent);if(this.scene instanceof ProceduralScene) this.scene.render(this.context,this.canvas.width/(window.devicePixelRatio||1),this.canvas.height/(window.devicePixelRatio||1),state.scene.id,state.sceneTime, state.scene?Math.max(0,Math.min(1,state.sceneTime/state.scene.duration)):1,{title:document.title,accent:document.accent,cameraZoom:this.cameraZoom,transitionPreset:this.transitionPreset});else this.scene.render(this.context,this.canvas.width/(window.devicePixelRatio||1),this.canvas.height/(window.devicePixelRatio||1),state.scene.id,state.sceneTime, state.scene?Math.max(0,Math.min(1,state.sceneTime/state.scene.duration)):1);} 
  destroy(){this.resizeObserver?.disconnect();}
}
