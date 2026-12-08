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
