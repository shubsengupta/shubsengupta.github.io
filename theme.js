// Dark and light. Follows the phone or computer unless someone picks one here; picking the same as the device goes back to following it.
(function(){
  const root=document.documentElement,dark=matchMedia('(prefers-color-scheme:dark)'),btn=document.getElementById('mode'),device=()=>dark.matches?'dark':'light';
  const saved=()=>{try{return localStorage.getItem('theme')}catch(e){return null}};
  const show=t=>{root.dataset.theme=t;if(btn){btn.setAttribute('aria-pressed',t==='dark');btn.title=t==='dark'?'Switch to light':'Switch to dark'}};
  window.setTheme=t=>{try{t===device()?localStorage.removeItem('theme'):localStorage.setItem('theme',t)}catch(e){}show(t)};
  dark.addEventListener('change',()=>{if(!saved())show(device())});
  if(btn)btn.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
  show(root.dataset.theme||device());
})();
