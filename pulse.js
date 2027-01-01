// The cursor in the browser tab icon fades in step with the cursor in the path at the top.
// It rests when the tab is in the background, or if someone prefers less motion.
(function(){
  const link=document.querySelector('link[type="image/svg+xml"]'),cur=document.querySelector('.cur');
  if(!link||!cur||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  fetch(link.href).then(r=>r.ok?r.text():Promise.reject()).then(svg=>{
    const at=svg.lastIndexOf('<rect')+5,icon={};
    const show=n=>link.href=icon[n]=icon[n]||'data:image/svg+xml,'+encodeURIComponent(svg.slice(0,at)+' opacity="'+n/10+'"'+svg.slice(at));
    let now=0,timer=0;
    const step=()=>{const n=Math.round(getComputedStyle(cur).opacity*10);if(n!==now)show(now=n)};
    const run=()=>{clearInterval(timer);if(document.hidden)show(now=10);else timer=setInterval(step,100)};
    document.addEventListener('visibilitychange',run);run();
  }).catch(()=>{});
})();
