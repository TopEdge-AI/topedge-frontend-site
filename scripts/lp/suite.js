(function(){
var d=document,w=window,$=function(s){return d.querySelector(s)},all=function(s){return [].slice.call(d.querySelectorAll(s))};
var mm=function(q){return w.matchMedia&&w.matchMedia(q).matches};
var small=mm('(max-width: 48rem)'),still=mm('(prefers-reduced-motion: reduce)')||(navigator.connection&&navigator.connection.saveData);
var C=function(s){return s&&s[0]=='~'?d.body.dataset.cdn+s.slice(1):s};
var play=function(v){var p=v.play();if(p&&p.catch)p.catch(function(){})};
// The ad's own utm_content rides in the first message, so the team sees which ad started the chat.
var ref='';
try{ref=new URLSearchParams(location.search).get('utm_content')||''}catch(e){}
ref=/^[\w-]{1,40}$/.test(ref)?'\n\nRef: '+ref:'';
if(ref)all('a[href^="https://wa.me/"]').forEach(function(a){a.href+=encodeURIComponent(ref)});
// Calculator: carts = orders / (1 - 70.22%), so carts left = orders x 0.7022 / 0.2978.
var o=$('#o'),a=$('#a'),cta=$('#calc-cta'),wa=cta.href.split('?')[0],rs=function(n){return '\u20b9'+Math.round(n).toLocaleString('en-IN')};
function calc(e){
  var n=+o.value,v=+a.value;
  $('#o-v').textContent=n.toLocaleString('en-IN');$('#a-v').textContent=rs(v);
  $('#lost').textContent=rs(Math.round(n*v*.7022/.2978/1000)*1000);
  if(e)cta.href=wa+'?text='+encodeURIComponent('Hi TopEdge AI, I saw your ad. I get about '+n+' orders a month. Help me win back my lost carts.'+ref);
}
calc();o.addEventListener('input',calc);a.addEventListener('input',calc);
// Monthly and yearly. Both prices are in the HTML.
all('.cycle button').forEach(function(b){b.addEventListener('click',function(){
  $('#plans').setAttribute('data-cycle',b.dataset.cycle);
  all('.cycle button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
})});
// The phone: my lines are typed and sent, theirs follow the typing dots, then it starts again.
(function(){
  var ph=$('#ph'),ms=all('#ph .m'),dots=$('#dots'),box=$('#ph-t'),send=$('.ph-in svg'),sub=$('#ph-sub'),vis=false,going=false;
  if(mm('(prefers-reduced-motion: reduce)')||!('IntersectionObserver' in w))return;
  ph.classList.add('live');
  var wait=function(t){return new Promise(function(r){(function go(){setTimeout(function(){vis&&!d.hidden?r():go()},t)})()})};
  async function run(){
    if(going)return;going=true;
    for(;;){
      ms.forEach(function(m){m.classList.remove('in')});
      await wait(700);
      for(var k=0;k<ms.length;k++){
        var m=ms[k];
        if(m.classList.contains('me')){
          var s=m.firstChild.nodeValue;box.classList.add('ty');
          for(var c=1;c<=s.length;c++){box.textContent=s.slice(0,c);await wait(k?55:24)}
          await wait(350);send.classList.add('hit');await wait(140);send.classList.remove('hit');
          box.classList.remove('ty');box.textContent='Message';m.classList.add('in');await wait(650);
        }else{
          sub.textContent='typing...';dots.classList.add('on');await wait(1300);
          dots.classList.remove('on');sub.textContent='Business account';m.classList.add('in');await wait(1200);
        }
      }
      await wait(5000);
    }
  }
  new IntersectionObserver(function(es){vis=es[es.length-1].isIntersecting;if(vis)run()},{threshold:.35}).observe(ph);
})();
// Hero film: starts with sound where the browser allows it. Most block that until the
// visitor does something, so it then plays muted and the first tap or key turns sound on.
var film=$('#lv'),snd=$('#snd'),loud=false,want=true,inView=false,load=function(){if(!film.getAttribute('src'))film.src=C(small?film.dataset.sm:film.dataset.lg)};
var label=function(){$('#snd-t').textContent=loud?'Mute':'Turn sound on';snd.classList.toggle('q',loud)};
function hush(){loud=false;film.muted=true;label()}
function start(first){
  load();film.muted=!want;
  var p=film.play();
  if(want)(p||Promise.resolve()).then(function(){if(film.muted||!want)return;if(!loud&&first)film.currentTime=0;loud=true;label();drop()}).catch(function(e){if(e&&e.name==='NotAllowedError'){hush();play(film)}});
  else if(p&&p.catch)p.catch(function(){});
}
function touch(e){if(!inView||loud||!want||still||snd.contains(e.target)||(e.target.closest&&e.target.closest('a')))return;start(true)}
var evs=['click','keydown'];
function drop(){evs.forEach(function(n){d.removeEventListener(n,touch,true)})}
evs.forEach(function(n){d.addEventListener(n,touch,true)});
film.addEventListener('playing',function(){film.classList.add('on')});
snd.addEventListener('click',function(){if(loud){want=false;hush();drop()}else{want=true;start(true)}});
var io='IntersectionObserver' in w;
if(io){
  // The film is the heaviest file here, so it starts only once the page itself has loaded.
  var go=function(){new IntersectionObserver(function(es){
    var on=es[es.length-1].isIntersecting;
    inView=on;
    if(on&&!still)loud||!want?(load(),play(film)):start();
    if(!on&&!film.paused)film.pause();
  },{threshold:.2}).observe($('#film'))};
  d.readyState=='complete'?go():w.addEventListener('load',go);
  // Feature clips. Posters load as the section comes near, not with the page.
  var clips=all('video.clip'),get=function(v){if(v&&!v.getAttribute('src')){v.preload='auto';v.src=C(v.dataset.src)}};
  var near=new IntersectionObserver(function(es){if(!es.some(function(e){return e.isIntersecting}))return;near.disconnect();clips.forEach(function(v){v.poster=v.dataset.poster});if(!still)get(clips[0])},{rootMargin:'1000px'});
  near.observe($('.feat'));
  if(!still){
    if(small){
      // Phones: the cards stick and stack, so a covered card still counts as on screen. The one
      // playing is the last card whose film has come up past the middle; the next one preloads.
      var cur=null,tick=0,pick=function(){
        tick=0;
        var h=w.innerHeight,top=null;
        clips.forEach(function(v){var r=v.getBoundingClientRect();if(r.top<h*.5&&r.bottom>h*.12)top=v});
        if(top!==cur){
          if(cur)cur.pause();
          cur=top;
          if(cur){get(cur);get(clips[clips.indexOf(cur)+1]);try{cur.currentTime=0}catch(e){}}
        }
        if(cur&&cur.paused&&!d.hidden)play(cur);
      },soon=function(){if(!tick)tick=requestAnimationFrame(pick)};
      w.addEventListener('scroll',soon,{passive:true});
      w.addEventListener('resize',soon);
      // Low-power mode and slow networks refuse the first play: ask again on a tap or when data lands.
      d.addEventListener('touchend',soon,{passive:true});
      d.addEventListener('visibilitychange',soon);
      clips.forEach(function(v){v.addEventListener('canplay',soon)});
      soon();
    }else{
      var cio=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){get(e.target);play(e.target)}else e.target.pause()});
      },{threshold:.35});
      clips.forEach(function(v){cio.observe(v)});
    }
  }
  // The phone bar appears once the hero button is gone and hides at the last one.
  var seen={},bar=$('#bar'),bio=new IntersectionObserver(function(es){
    es.forEach(function(e){seen[e.target.id||'end']=e.isIntersecting});
    bar.classList.toggle('on',!seen['hero-cta']&&!seen.end);
  });
  bio.observe($('#hero-cta'));bio.observe($('.end'));
}else $("#bar").classList.add('on');
})();
// Quick setup form (owner, 11 Dec 2026). Every Claim Free Setup button opens it; without
// JavaScript the buttons still open WhatsApp. Leads go to /api/lead (a Netlify Function that
// forwards to TopEdge Ops); if that fails, the WhatsApp button carries the answers instead.
(function(){
var d=document,w=window,$=function(s){return d.querySelector(s)},all=function(s){return [].slice.call(d.querySelectorAll(s))};
var lf=$('#lf');if(!lf)return;
var sheet=lf.querySelector('.lf-s'),form=$('#lf-f'),back=$('#lf-back'),dots=all('.lf-dots li'),nameIn=$('#lf-n'),telIn=$('#lf-t'),err=$('#lf-err'),go=form.querySelector('.lf-go'),wa=$('#lf-wa');
var waBase=wa.getAttribute('href').split('?')[0],q=new URLSearchParams(location.search),ref=q.get('utm_content')||'';
ref=/^[\w-]{1,40}$/.test(ref)?ref:'';
var still=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
var opener=null,ctaId='',step=1,isOpen=false,calcTouched=false,KEY='te_lf_done';
var emit=function(x){try{d.dispatchEvent(new CustomEvent('te:lead',{detail:x}))}catch(e){}};
var band=function(n){return n<100?'Under 100 orders':n<500?'100 to 500 orders':n<2000?'500 to 2,000 orders':'2,000+ orders'};
var orders=function(){var r=form.querySelector('input[name=orders]:checked');return r?r.value:''};
var digits=function(){var v=telIn.value.replace(/\D/g,'');if(v.length>10)v=v.replace(/^(91|0)/,'');return v.slice(-10)};
var o=$('#o');if(o)o.addEventListener('input',function(){calcTouched=true});
function show(n){
  step=n;
  all('.lf-p').forEach(function(p){p.classList.toggle('on',+p.dataset.p===n)});
  dots.forEach(function(x,i){x.classList.toggle('on',i<Math.min(n,2))});
  back.hidden=n!==2;
  lf.querySelector('.lf-dots').style.visibility=n===3?'hidden':'';
  sheet.setAttribute('aria-labelledby',n===1?'lf-q1':n===2?'lf-q2':'lf-dh');
}
function waText(name){
  var t='Hi TopEdge AI'+(name?', I’m '+name:'')+'. ';
  var ob=orders();if(ob&&ob!=='No Shopify store')t+='My Shopify store gets '+ob.replace(' orders','')+' orders a month. ';else if(ob)t+='I don\u2019t have a Shopify store yet. ';
  t+='I’d like the free setup.';
  if(ref)t+='\n\nRef: '+ref;
  return waBase+'?text='+encodeURIComponent(t);
}
function done(name,sent){
  var first=(name||'').trim().split(/\s+/)[0];
  $('#lf-dh').textContent=sent?(first?'Thanks, '+first+'.':'You’re in.'):'One more tap';
  $('#lf-ds').textContent=sent?'Our team will message you on WhatsApp to set up your store.':'Send us this on WhatsApp so our team can set up your store.';
  wa.href=waText(name);
  wa.querySelector('span').textContent=sent?'Chat with us now':'Send on WhatsApp';
  show(3);
  setTimeout(function(){$('.lf-done').focus()},60);
}
function lock(on){d.documentElement.classList.toggle('lf-lock',on)}
function open(btn){
  if(isOpen)return;isOpen=true;opener=btn;ctaId=(btn&&btn.dataset.ctaId)||'';
  var saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  lf.hidden=false;lock(true);
  if(saved&&saved.name){done(saved.name,saved.sent)}
  else if(btn&&btn.id==='calc-cta'&&calcTouched&&o){
    var v=band(+o.value);all('input[name=orders]').forEach(function(r){r.checked=r.value===v});show(2);
  }else show(orders()?2:1);
  void sheet.offsetWidth;lf.classList.add('on');
  try{history.pushState({lf:1},'')}catch(e){}
  setTimeout(function(){var f=step===1?form.querySelector('input[name=orders]:checked')||form.querySelector('input[name=orders]'):step===2?nameIn:$('.lf-done');f&&f.focus({preventScroll:true})},still?0:340);
  emit({step:'open',cta_id:ctaId});
}
function close(fromPop){
  if(!isOpen)return;isOpen=false;
  if(!fromPop&&history.state&&history.state.lf){try{history.back()}catch(e){}}
  lf.classList.remove('on');sheet.style.transform='';
  setTimeout(function(){lf.hidden=true;lock(false);opener&&opener.focus&&opener.focus({preventScroll:true})},still?0:420);
}
all('[data-lf]').forEach(function(a){a.addEventListener('click',function(e){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();open(a);
})});
all('[data-lf-close]').forEach(function(b){b.addEventListener('click',function(){close()})});
w.addEventListener('popstate',function(){if(isOpen)close(true)});
back.addEventListener('click',function(){show(1);var r=form.querySelector('input[name=orders]:checked');r&&r.focus()});
form.addEventListener('change',function(e){
  if(e.target.name!=='orders')return;
  emit({step:'answer',orders_band:e.target.value});
  setTimeout(function(){show(2);nameIn.focus()},still?0:200);
});
// Typing: digits only, a space after five, and a pasted +91 or leading 0 is dropped.
telIn.addEventListener('input',function(){var v=digits();telIn.value=v.length>5?v.slice(0,5)+' '+v.slice(5):v;telIn.closest('.lf-f').classList.remove('bad');err.textContent=''});
nameIn.addEventListener('input',function(){nameIn.closest('.lf-f').classList.remove('bad');err.textContent=''});
nameIn.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();telIn.focus()}});
d.addEventListener('keydown',function(e){
  if(!isOpen)return;
  if(e.key==='Escape'){close();return}
  if(e.key!=='Tab')return;
  var f=[].slice.call(sheet.querySelectorAll('button:not([hidden]),input:not(.lf-hp),a[href],[tabindex="0"]')).filter(function(x){return x.offsetParent!==null&&!(x.type==='radio'&&!x.checked&&form.querySelector('input[name=orders]:checked'))});
  if(!f.length)return;var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}
});
// Drag the sheet down to close it (phones).
(function(){var y0=null,dy=0;
  sheet.addEventListener('touchstart',function(e){if(sheet.scrollTop>0||e.target.closest('input,button,a,label'))return;y0=e.touches[0].clientY;dy=0;sheet.style.transition='none'},{passive:true});
  sheet.addEventListener('touchmove',function(e){if(y0===null)return;dy=Math.max(0,e.touches[0].clientY-y0);sheet.style.transform='translateY('+dy+'px)'},{passive:true});
  sheet.addEventListener('touchend',function(){if(y0===null)return;y0=null;sheet.style.transition='';if(dy>90)close();else sheet.style.transform=''});
})();
form.addEventListener('submit',function(e){
  e.preventDefault();
  var name=nameIn.value.trim().replace(/\s+/g,' '),tel=digits();
  if(name.length<2){nameIn.closest('.lf-f').classList.add('bad');err.textContent='Please enter your name.';nameIn.focus();return}
  if(!/^[6-9]\d{9}$/.test(tel)){telIn.closest('.lf-f').classList.add('bad');err.textContent='Please enter a 10-digit mobile number.';telIn.focus();return}
  if(!orders()){show(1);return}
  if(form.company_site.value){done(name,true);return}
  go.disabled=true;go.classList.add('busy');
  var body={name:name,phone:'+91'+tel,orders:orders(),cta_id:ctaId,page:location.pathname,ref:ref};
  ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'].forEach(function(k){var v=q.get(k);if(v)body[k]=v.slice(0,120)});
  var ctl='AbortController' in w?new AbortController():null,t=setTimeout(function(){ctl&&ctl.abort()},9000);
  fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),signal:ctl&&ctl.signal,keepalive:true})
    .then(function(r){return r.ok?r.json():null}).then(function(j){return !!(j&&j.ok===true)})
    .catch(function(){return false})
    .then(function(ok){
      clearTimeout(t);go.disabled=false;go.classList.remove('busy');
      try{localStorage.setItem(KEY,JSON.stringify({name:name,sent:ok}))}catch(e){}
      emit({step:'submit',orders_band:orders(),status:ok?'sent':'fallback',cta_id:ctaId});
      done(name,ok);
    });
});
})();
