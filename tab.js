// The cursor in the browser tab icon takes the colour of the section you're in, like the one in the path at the top.
(function(){
  const link=document.querySelector('link[type="image/svg+xml"]'),bar=document.querySelector('.path');
  if(!link||!bar)return;
  fetch(link.href).then(r=>r.ok?r.text():Promise.reject()).then(svg=>{
    const at=svg.lastIndexOf('fill="')+6;let now=svg.slice(at,at+7),timer=0;
    const paint=()=>{const c=getComputedStyle(bar).getPropertyValue('--acc').trim();
      if(!/^#[0-9a-f]{6}$/i.test(c)||c===now)return;
      now=c;link.href='data:image/svg+xml,'+encodeURIComponent(svg.slice(0,at)+c+svg.slice(at+7))};
    // Wait a beat, so scrolling fast past several sections doesn't flicker.
    new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(paint,150)}).observe(bar,{attributes:true,attributeFilter:['data-s']});
    paint();
  }).catch(()=>{});
})();
