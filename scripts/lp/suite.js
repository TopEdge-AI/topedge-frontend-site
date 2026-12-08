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
