// The cursor in the browser tab icon fades slowly down and back up.
// It rests when the tab is in the background, or if someone prefers less motion.
(function(){
  const link=document.querySelector('link[type="image/svg+xml"]');
  if(!link||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  fetch(link.href).then(r=>r.ok?r.text():Promise.reject()).then(svg=>{
    const at=svg.lastIndexOf('<rect')+5,icon={};
    const show=n=>link.href=icon[n]=icon[n]||'data:image/svg+xml,'+encodeURIComponent(svg.slice(0,at)+' opacity="'+n/10+'"'+svg.slice(at));
    let now=0,timer=0;
    const step=()=>{const n=Math.round(6.25+3.75*Math.cos(performance.now()/2800*2*Math.PI));if(n!==now)show(now=n)};
    const run=()=>{clearInterval(timer);if(document.hidden)show(now=10);else timer=setInterval(step,100)};
    document.addEventListener('visibilitychange',run);run();
  }).catch(()=>{});
})();
