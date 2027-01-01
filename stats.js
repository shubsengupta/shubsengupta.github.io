// Live site only, so the draft and local copies don't count as visits.
if(/^(www\.)?shub\.ca$/.test(location.hostname)){
  // Old /travel.html and /index.html links still work; this tidies the address.
  if(/\.html$/.test(location.pathname))try{history.replaceState(null,'',location.pathname.replace(/(index)?\.html$/,'')+location.search+location.hash)}catch(e){}
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  gtag('js',new Date());
  gtag('config','G-ZQV36XBSGR',{allow_google_signals:false,allow_ad_personalization_signals:false});
  // Google Analytics waits until the page has finished loading, so it doesn't slow it down.
  const load=()=>setTimeout(()=>{const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-ZQV36XBSGR';document.head.append(s)},300);
  document.readyState==='complete'?load():addEventListener('load',load);
}
