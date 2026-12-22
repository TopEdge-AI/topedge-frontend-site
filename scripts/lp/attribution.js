(function(){
  var SLUG='{{SLUG}}';
  var SIGNUP_URL='{{SIGNUP_URL}}';
  var KEYS=['gclid','gbraid','wbraid','fbclid','utm_source','utm_medium','utm_campaign','utm_term','utm_content','ref'];
  var d={},n=0,s=null;
  // Consent (src/marketing/lib/tracking/consent.ts): in the EEA, UK and Switzerland
  // nothing is written until Accept. The values still ride on the signup link below.
  // Time zone decides the region, as on every other page; te_consent is the choice.
  // A stored choice also updates Google's consent state; the gtag commands queued in
  // <head> are processed with it, inside the EEA default's wait_for_update window.
  var kp=1;
  try{var cv=(document.cookie.match(/te_consent=([a-z]+)/)||[])[1];kp=cv!='denied'&&(cv=='granted'||!/^Europe\/|^Atlantic\/(Azores|Madeira|Canary|Reykjavik|Fa)|^Africa\/Ceuta/.test(Intl.DateTimeFormat().resolvedOptions().timeZone));if(cv&&window.gtag){cv=cv=='granted'?cv:'denied';gtag('consent','update',{ad_storage:cv,ad_user_data:cv,ad_personalization:cv,analytics_storage:cv})}}catch(e){}
  try{
    var p=new URLSearchParams(location.search);
    KEYS.forEach(function(k){var v=p.get(k);if(v){d[k]=v.slice(0,200);n++;}});
    if(n){
      d.lp=SLUG;d.ts=new Date().toISOString();s=JSON.stringify(d);
      if(kp){
      try{localStorage.setItem('te_attr',s);}catch(e){}
      document.cookie='te_attr='+encodeURIComponent(s)+'; max-age=7776000; path=/; domain=.topedgeai.com; SameSite=Lax';
      }
    }else{
      try{s=localStorage.getItem('te_attr');}catch(e){}
    }
    var o=s?JSON.parse(s):{};
    var q=KEYS.filter(function(k){return o[k];}).map(function(k){return k+'='+encodeURIComponent(o[k]);});
    // Partner referral (?via=code&vl=slug), same rules as src/marketing/lib/partnerRef.ts:
    // te_ref in localStorage + cookie for 90 days, last partner click wins, UTMs never touch it,
    // one click beacon per capturing load. Forwarded to signup as via/vl.
    var r=null;
    try{
      var cl=function(v){return String(v||'').replace(/[<>"'`]/g,'').trim().slice(0,200).toLowerCase();};
      var vc=cl(p.get('via')),vs=cl(p.get('vl'));
      if(/^[a-z0-9-]{3,24}$/.test(vc)){
        if(!/^[a-z0-9-]{1,32}$/.test(vs))vs='';
        r={c:vc,l:vs,ts:new Date().toISOString(),lp:location.pathname.slice(0,200)};
        var rj=JSON.stringify(r),h=location.hostname;
        if(kp){try{localStorage.setItem('te_ref',rj);}catch(e){}
        document.cookie='te_ref='+encodeURIComponent(rj)+'; Path=/; Max-Age=7776000; SameSite=Lax'+(h==='topedgeai.com'||/\.topedgeai\.com$/.test(h)?'; Domain=.topedgeai.com':'')+(location.protocol==='https:'?'; Secure':'');}
        if(navigator.sendBeacon)navigator.sendBeacon('{{PARTNERS_API}}/v1/public/click',new Blob([JSON.stringify({code:vc,slug:vs})],{type:'text/plain'}));
      }else{
        var rs=null;try{rs=localStorage.getItem('te_ref');}catch(e){}
        if(!rs){var rm=document.cookie.match(/(?:^|;\s*)te_ref=([^;]*)/);rs=rm?decodeURIComponent(rm[1]):null;}
        if(rs){r=JSON.parse(rs);if(!/^[a-z0-9-]{3,24}$/.test(cl(r.c))||!(Date.now()-Date.parse(r.ts)<7776000000))r=null;}
      }
    }catch(e){r=null;}
    if(r){q.push('via='+encodeURIComponent(cl(r.c)));if(/^[a-z0-9-]{1,32}$/.test(cl(r.l)))q.push('vl='+encodeURIComponent(cl(r.l)));}
    q.push('lp='+encodeURIComponent(SLUG));
    // from=www is what the dashboard reads to clear a stale paid-plan intent, and it is
    // added here because this link no longer passes through the www /signup route.
    q.push('from=www');
    // Straight to the dashboard, not through www/signup. That route is a React page whose
    // only job is to redirect, and booting it costs ~758 KB of JS and CSS before the
    // browser can move — paid for on every single ad click, between "I clicked buy" and
    // "I see a form". Nothing is lost by skipping it: the query string below already
    // carries the click ids, and the API reads the same te_attr cookie by itself.
    var href=SIGNUP_URL+'?'+q.join('&');
    // Only the trial links carry attribution into signup. The Shopify link goes to the App Store as is.
    // A plan card's own CTA keeps the plan it was clicked from, so signup opens on that plan
    // rather than dropping the visitor back at the top of the list.
    //
    // The billing cycle rides along too. The page opens on Yearly, and a visitor who reads a
    // yearly price, picks a plan and then lands on a signup form defaulting to monthly has been
    // quoted one number and shown another. Yearly is also the only cycle where a click from this
    // campaign pays for itself on the first payment, so losing the cycle here is not cosmetic.
    var plansEl=document.getElementById('plans');
    var setHrefs=function(){
      var c=plansEl?plansEl.getAttribute('data-cycle'):'';
      document.querySelectorAll('a[data-cta="trial"]').forEach(function(a){
        var plan=a.getAttribute('data-plan'),u=href;
        if(plan)u+='&plan='+encodeURIComponent(plan);
        if(c)u+='&cycle='+encodeURIComponent(c);
        a.href=u;
      });
    };
    setHrefs();
    // The toggle's own handler sets data-cycle on #plans; defer so this reads the new value.
    document.querySelectorAll('.cycle button[data-cycle]').forEach(function(b){
      b.addEventListener('click',function(){setTimeout(setHrefs,0)});
    });
  }catch(e){}
  // Two measurable paths: the primary trial CTA and the secondary Shopify install click.
  //
  // The trial CTA also sends a Google Ads conversion when one is configured. That send
  // is what lets Google optimise towards the people who actually reach signup — it is
  // not the reporting number. The account is created on dash.topedgeai.com, so the real
  // signup, activation and payment events arrive there and by offline import keyed on
  // the gclid stored above. Treat this one as a secondary conversion in the Ads UI.
  var SEND_TO='{{ADS_SEND_TO}}';
  try{
    document.querySelectorAll('a[data-cta]').forEach(function(a){
      a.addEventListener('click',function(){
        if(!window.gtag)return;
        if(a.getAttribute('data-cta')==='shopify'){window.gtag('event','shopify_install_click',{page:location.pathname});return}
        // transport_type:'beacon' is load-bearing, not a nicety. This link
        // navigates to dash.topedgeai.com on the same tab, and without a beacon
        // gtag's request is cancelled the moment the page unloads — the click
        // happens, PostHog records it (it beacons by default), and Google never
        // hears about it. That is exactly what happened between 18 and 21 Oct:
        // seven recorded CTA clicks, zero conversions reported.
        window.gtag('event','cta_click',{page:location.pathname,cta:'trial',transport_type:'beacon'});
        // Our own staff (?te_internal=1) never send an Ads conversion.
        if(SEND_TO&&!/te_internal=1/.test(document.cookie))window.gtag('event','conversion',{send_to:SEND_TO,page_path:location.pathname,transport_type:'beacon'});
      });
    });
  }catch(e){}
})();
