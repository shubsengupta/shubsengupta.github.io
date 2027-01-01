// The cursor in the browser tab icon blinks, like the one in the path at the top.
// It rests when the tab is in the background, or if someone prefers less motion.
(function(){
  const link=document.querySelector('link[type="image/svg+xml"]');
  if(!link||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  fetch(link.href).then(r=>r.ok?r.text():Promise.reject()).then(svg=>{
    const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s),on=uri(svg),off=uri(svg.replace(/<rect[^>]*\/><\/svg>/,'</svg>'));
    let lit=true,t=0;
    const show=v=>{lit=v;link.href=v?on:off};
    const run=()=>{clearInterval(t);show(true);if(!document.hidden)t=setInterval(()=>show(!lit),550)};
    document.addEventListener('visibilitychange',run);run();
  }).catch(()=>{});
})();
