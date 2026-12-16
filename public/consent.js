/* Cookie consent + Meta pixel. Nothing loads, and no banner shows, until PIXEL_ID is set. */
(function(){
  var PIXEL_ID='1902414930772305';
  if(!PIXEL_ID)return;
  var KEY='kinnly-consent',loaded=false;
  function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function save(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function load(){
    if(loaded)return;loaded=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',PIXEL_ID);fbq('track','PageView');
  }
  function clearCookies(){
    ['_fbp','_fbc'].forEach(function(n){['','; domain=.'+location.hostname.replace(/^www\./,'')].forEach(function(d){document.cookie=n+'=; Max-Age=0; path=/'+d})});
  }
  function banner(){
    if(document.getElementById('kc'))return;
    var d=document.createElement('div');d.id='kc';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie choices');
    d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;max-width:560px;margin:0 auto;background:#fff;color:#111;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.35);padding:18px;font:15px/1.45 "DM Sans",-apple-system,sans-serif';
    d.innerHTML='<p style="margin:0 0 12px">Can we use Meta advertising cookies to see whether our ads lead to bookings? The site works the same if you say no. <a href="privacy.html#cookies" style="color:#111;text-decoration:underline">Privacy policy</a></p><div style="display:flex;gap:10px"></div>';
    [['Decline','no'],['Accept','yes']].forEach(function(o){
      var b=document.createElement('button');b.type='button';b.textContent=o[0];
      b.style.cssText='flex:1;padding:11px;border-radius:999px;border:1.5px solid #111;background:#111;color:#fff;font:inherit;font-weight:700;cursor:pointer';
      b.onclick=function(){var was=read();save(o[1]);d.remove();if(o[1]==='yes')load();else{clearCookies();if(was==='yes')location.reload()}};
      d.lastChild.appendChild(b);
    });
    document.body.appendChild(d);
  }
  // /booked (shown after a calendar booking) tells the landing page to record the booking.
  var booked=false;
  window.addEventListener('message',function(e){if(!booked&&e.origin===location.origin&&e.data==='kinnly-booked'&&window.fbq){booked=true;fbq('track','Schedule')}});
  var c=read();
  if(c==='yes')load();else if(c!=='no')banner();
  var legal=document.querySelector('footer .legal span:last-child')||document.querySelector('footer');
  var a=document.createElement('a');a.href='#';a.textContent='Cookie settings';a.onclick=function(e){e.preventDefault();banner()};
  if(legal){legal.appendChild(document.createTextNode(' · '));legal.appendChild(a)}
  else{a.style.cssText='display:block;text-align:center;padding:14px 14px 90px;font:13px sans-serif;color:inherit;opacity:.7';document.body.appendChild(a)}
})();
