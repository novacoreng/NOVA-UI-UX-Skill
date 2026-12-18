import test from 'node:test';
import assert from 'node:assert/strict';
import { createScrollModel, mountAdaptiveNav } from '../src/nova-ui-ux/adaptive/navigation.mjs';
import { mountSheet } from '../src/nova-ui-ux/adaptive/sheet.mjs';
test('sustained scroll contracts, reverse expands, top restores', () => {
  const m=createScrollModel();
  assert.equal(m.sample(13),false); assert.equal(m.sample(29),false);
  assert.equal(m.sample(44),true); assert.equal(m.sample(39),true);
  assert.equal(m.sample(25),false); assert.equal(m.sample(0),false);
});
test('jitter, overscroll, nonfinite and locking', () => {
  const m=createScrollModel(); m.reset(200);
  for(const y of [201,200,202,200,204,200]) assert.equal(m.sample(y),false);
  assert.equal(m.sample(240),true); assert.equal(m.sample(NaN),true);
  assert.equal(m.sample(260,true),false); assert.equal(m.sample(261),false);
  assert.equal(m.sample(-20),false);
});
test('route reset and lock discard previous travel', () => {
  const m=createScrollModel(); m.sample(26); m.reset(100);
  assert.equal(m.sample(104),false); assert.equal(m.sample(134),true);
  assert.equal(m.sample(140,true),false); assert.equal(m.sample(141),false);
});
class Media extends EventTarget { matches=false; }
function fixture(){
  const win=new EventTarget(), media=[new Media(),new Media()];
  Object.assign(win,{AbortController,scrollY:0,innerHeight:600,matchMedia:q=>media[q.includes('760')?1:0]});
  let job, next=0; win.requestAnimationFrame=f=>{job=f;return ++next}; win.cancelAnimationFrame=()=>{job=null};
  const doc={defaultView:win,documentElement:{scrollHeight:2000},activeElement:null,querySelector:()=>null};
  const nav=Object.assign(new EventTarget(),{ownerDocument:doc,dataset:{},contains:()=>false});
  const flush=()=>{const f=job;job=null;f?.()};
  const scroll=y=>{win.scrollY=y;win.dispatchEvent(new Event('scroll'));flush()};
  return {nav,win,doc,media,scroll,flush};
}
test('mounted controller handles scroll, preference, desktop, manual lock and cleanup',()=>{
  const {nav,media,scroll}=fixture();const ctl=mountAdaptiveNav(nav,{scrollRoot:nav.ownerDocument.defaultView});
  assert.equal(nav.dataset.compact,'false');scroll(80);assert.equal(nav.dataset.compact,'true');
  media[0].matches=true;media[0].dispatchEvent(new Event('change'));scroll(200);assert.equal(nav.dataset.compact,'false');
  media[0].matches=false; media[1].matches=true;scroll(260);assert.equal(nav.dataset.compact,'false');
  media[1].matches=false;ctl.setEnabled(false);scroll(400);assert.equal(nav.dataset.compact,'false');
  ctl.setEnabled(true);scroll(460);assert.equal(nav.dataset.compact,'true');ctl.destroy();scroll(500);assert.equal(nav.dataset.compact,undefined);
});
test('pointer lock keeps visual state while pressed',()=>{
  const {nav,win,scroll,flush}=fixture();const ctl=mountAdaptiveNav(nav,{scrollRoot:win});
  scroll(80);nav.dispatchEvent(new Event('pointerdown'));scroll(20);assert.equal(nav.dataset.compact,'true');
  win.dispatchEvent(new Event('pointerup'));flush();assert.equal(nav.dataset.compact,'false');ctl.destroy();
});
test('sheet close button and drag alternative restore focus',()=>{
  const win={AbortController};let focused=0;const opener={isConnected:true,focus:()=>focused++};
  const dialog=Object.assign(new EventTarget(),{ownerDocument:{defaultView:win,activeElement:opener},open:false});
  dialog.showModal=()=>dialog.open=true;dialog.close=()=>{dialog.open=false;dialog.dispatchEvent(new Event('close'))};
  const handle=Object.assign(new EventTarget(),{setPointerCapture:()=>{}}),closeButton=new EventTarget();
  const sheet=mountSheet(dialog,{handle,closeButton});sheet.open();assert.equal(dialog.open,true);
  closeButton.dispatchEvent(new Event('click'));assert.equal(dialog.open,false);assert.equal(focused,1);
  sheet.open();const event=(type,y)=>Object.assign(new Event(type),{isPrimary:true,button:0,clientX:10,clientY:y,pointerId:1});
  handle.dispatchEvent(event('pointerdown',10));handle.dispatchEvent(event('pointerup',100));assert.equal(dialog.open,false);assert.equal(focused,2);
  sheet.destroy();
});
test('pointer outside navigation does not restore compact state',()=>{
  const {nav,win,scroll}=fixture();const ctl=mountAdaptiveNav(nav,{scrollRoot:win});
  scroll(80);win.dispatchEvent(new Event('pointerup'));assert.equal(nav.dataset.compact,'true');ctl.destroy();
});
test('keyboard focus and editable field lock expansion',()=>{
  const {nav,win,doc,scroll}=fixture();const ctl=mountAdaptiveNav(nav,{scrollRoot:win});
  scroll(80);doc.activeElement={matches:q=>q.includes('textarea')};scroll(160);
  assert.equal(nav.dataset.compact,'false');
  doc.activeElement={matches:()=>false};scroll(200);assert.equal(nav.dataset.compact,'true');
  nav.contains=()=>true;doc.activeElement={matches:q=>q===':focus-visible'};scroll(250);
  assert.equal(nav.dataset.compact,'false');ctl.destroy();
});
