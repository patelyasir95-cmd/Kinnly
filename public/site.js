(function(){
  var screens=document.querySelectorAll('.screen');
  function fit(el){el.style.setProperty('--s',el.clientWidth/680)}
  if('ResizeObserver' in window){var ro=new ResizeObserver(function(es){es.forEach(function(e){fit(e.target)})});screens.forEach(function(s){ro.observe(s)})}
  else{screens.forEach(fit);window.addEventListener('resize',function(){screens.forEach(fit)})}
  // close the features menu when clicking elsewhere
  document.addEventListener('click',function(e){document.querySelectorAll('details.dd[open]').forEach(function(d){if(!d.contains(e.target))d.removeAttribute('open')})});
  var w=document.getElementById('wave');
  if(w){var n=72,h='';for(var i=0;i<n;i++){var x=i/n,env=.25+.75*Math.abs(Math.sin(x*Math.PI*2.2))*(.55+.45*Math.sin(x*17)),hh=Math.max(10,Math.round(env*100));h+='<i style="--h:'+hh+'%;--d:-'+(i%9)*.17+'s"></i>'}w.innerHTML=h}
  var au=document.getElementById('callaudio');
  if(au){
    var cues=[{"s": "a", "t": 0.3, "x": "Good evening, Willow Health Clinic, you're speaking to Ava. How can I help?"}, {"s": "c", "t": 3.89, "x": "Hi there, is it possible I can speak to a physio, please?"}, {"s": "a", "t": 7.01, "x": "Of course. Can I first take your name, and what you're calling about today?"}, {"s": "c", "t": 10.87, "x": "Yeah, my name's James Carter. I've done something to my lower back and I really can't bend over, and I'm in a lot of pain."}, {"s": "a", "t": 17.84, "x": "Oh no, that doesn't sound fun at all. Well, let's see how we can get you sorted, James."}, {"s": "a", "t": 22.28, "x": "Our physios are with patients at the moment, so they can't come to the phone,"}, {"s": "a", "t": 26.22, "x": "but I can get you booked in to see one of them. What days would suit you?"}, {"s": "c", "t": 30.45, "x": "When's the soonest I can come in?"}, {"s": "a", "t": 32.72, "x": "Let me have a look…"}, {"s": "a", "t": 34.06, "x": "The earliest I've got is Thursday at half five, or Friday morning at nine."}, {"s": "c", "t": 39.77, "x": "Is it possible you have anything sooner than that?"}, {"s": "a", "t": 42.31, "x": "Unfortunately, that's the earliest we have available."}, {"s": "a", "t": 44.78, "x": "But if we get any cancellations before then, I'll get in touch with you straight away."}, {"s": "c", "t": 49.29, "x": "Ah, okay then, that's fine. I mean, I guess it's gonna have to do Thursday at half five."}, {"s": "a", "t": 53.91, "x": "Perfect. And what's the best mobile number to reach you on?"}, {"s": "c", "t": 57.16, "x": "Yeah, it's 07700 ••• •••"}, {"s": "a", "t": 64.23, "x": "Lovely. You're all booked in for Thursday at half five."}, {"s": "a", "t": 67.11, "x": "I'll send you a text to confirm now, and a reminder the day before."}, {"s": "c", "t": 71.13, "x": "Brilliant. Thank you. Thank you very much."}, {"s": "a", "t": 73.95, "x": "You're very welcome, James. Take it easy on that back, and we'll see you Thursday. Bye now!"}, {"s": "c", "t": 79.64, "x": "Bye now."}];
    var pl=document.getElementById('callplay'),box=pl.closest('.callv'),sub=document.getElementById('callsub'),pr=document.getElementById('callprog'),cur=-1;
    function idle(){sub.className='sub idle';sub.innerHTML='<em>Demo call · 1:21</em><span>Press play to hear a physio appointment being booked</span>';cur=-1}
    function show(i){if(i===cur)return;cur=i;var c=cues[i];sub.className='sub';sub.innerHTML='<em class="'+(c.s==='c'?'caller':'')+'">'+(c.s==='c'?'Caller':'AI receptionist · 21:47')+'</em><span>'+c.x+'</span>'}
    idle();
    pl.addEventListener('click',function(){if(au.paused){var p=au.play();if(p&&p.catch)p.catch(function(){})}else au.pause()});
    au.addEventListener('play',function(){box.classList.add('on')});
    au.addEventListener('pause',function(){box.classList.remove('on')});
    au.addEventListener('ended',function(){au.currentTime=0;idle();pr.style.width='0'});
    au.addEventListener('timeupdate',function(){var t=au.currentTime,i;for(i=cues.length-1;i>=0;i--){if(t>=cues[i].t-.15){show(i);break}}if(au.duration)pr.style.width=(t/au.duration*100)+'%'});
  }
  var bm=document.getElementById('bill-m'),ba=document.getElementById('bill-a');
  if(bm&&ba){
    var onb=document.getElementById('onb');
    function set(annual){ba.setAttribute('aria-pressed',annual);bm.setAttribute('aria-pressed',!annual);if(onb)onb.hidden=!annual;
      document.querySelectorAll('.plan .su').forEach(function(p){p.textContent=annual?p.dataset.a:p.dataset.m});
      document.querySelectorAll('.plan .amt').forEach(function(p){var s=p.querySelector('span');s.textContent=annual?p.dataset.a:p.dataset.m;p.classList.remove('flip');void p.offsetWidth;p.classList.add('flip')});
      try{localStorage.setItem('kinnly-bill',annual?'a':'m')}catch(e){}}
    bm.addEventListener('click',function(){set(false)});ba.addEventListener('click',function(){set(true)});
    var saved=null;try{saved=localStorage.getItem('kinnly-bill')}catch(e){}set(saved!=='m');
  }
  var calc=document.getElementById('calc');
  if(calc){
    var ids=['c-miss','c-book','c-val'];
    function run(){var m=+document.getElementById('c-miss').value,b=+document.getElementById('c-book').value,v=+document.getElementById('c-val').value;
      document.getElementById('o-miss').textContent=m;document.getElementById('o-book').textContent=b+'%';document.getElementById('o-val').textContent='£'+v;
      var lost=Math.round(m*4.33*(b/100)*v);document.getElementById('o-lost').textContent='£'+lost.toLocaleString('en-GB')}
    ids.forEach(function(i){document.getElementById(i).addEventListener('input',run)});run();
  }
})();