(function(){
var d=document,w=window,$=function(s){return d.querySelector(s)},all=function(s){return [].slice.call(d.querySelectorAll(s))};
var mm=function(q){return w.matchMedia&&w.matchMedia(q).matches};
var small=mm('(max-width: 48rem)'),still=mm('(prefers-reduced-motion: reduce)')||(navigator.connection&&navigator.connection.saveData);
var C=function(s){return s&&s[0]=='~'?d.body.dataset.cdn+s.slice(1):s};
var play=function(v){var p=v.play();if(p&&p.catch)p.catch(function(){})};
// The ad's own utm_content rides in the first message, so the team sees which ad started the chat.
try{
  var ref=new URLSearchParams(location.search).get('utm_content')||'';
  if(/^[\w-]{1,40}$/.test(ref))all('a[href^="https://wa.me/"]').forEach(function(a){a.href+=encodeURIComponent('\n\nRef: '+ref)});
}catch(e){}
// Hero film: muted until the visitor asks for sound, then from the start with controls.
var film=$('#lv'),snd=$('#snd'),load=function(){if(!film.getAttribute('src'))film.src=C(small?film.dataset.sm:film.dataset.lg)};
film.addEventListener('playing',function(){film.classList.add('on')});
snd.addEventListener('click',function(){load();film.muted=false;film.loop=false;film.controls=true;film.currentTime=0;film.classList.add('on');snd.hidden=true;play(film)});
var io='IntersectionObserver' in w;
if(io){
  new IntersectionObserver(function(es){
    var on=es[0].isIntersecting;
    if(on&&!still&&!film.controls){load();play(film)}
    if(!on&&!film.paused)film.pause();
  },{threshold:.2}).observe($('#film'));
  // Feature clips. On phones the cards stack over each other, so only the top one plays.
  var clips=all('video.clip');
  if(!still){
    var cio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        var v=e.target;
        if(!e.isIntersecting){v.pause();return}
        if(!v.getAttribute('src'))v.src=C(v.dataset.src);
        if(small)clips.forEach(function(o){if(o!==v)o.pause()});
        play(v);
      });
    },{threshold:.45});
    clips.forEach(function(v){cio.observe(v)});
  }
  // The phone bar appears once the hero button is gone and hides at the last one.
  var seen={},bar=$('#bar'),bio=new IntersectionObserver(function(es){
    es.forEach(function(e){seen[e.target.id||'end']=e.isIntersecting});
    bar.classList.toggle('on',!seen['hero-cta']&&!seen.end);
  });
  bio.observe($('#hero-cta'));bio.observe($('.end'));
}else $("#bar").classList.add('on');
})();
