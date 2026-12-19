/* Contador de visitas (GoatCounter): sin cookies ni datos personales. */
(function(){
  var COD='silenciopositivo';                     // código de la cuenta; vacío = apagado
  try{if(/[?&]nocontar\b/.test(location.search))localStorage.setItem('skipgc','t');}catch(e){}
  if(!COD)return;
  var cola=[],primera=true;
  window.goatcounter={no_onload:true,endpoint:'https://'+COD+'.goatcounter.com/count'};
  function envia(v){window.goatcounter&&window.goatcounter.count?window.goatcounter.count(v):cola.push(v);}
  function pagina(){
    var base=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/'),h=location.hash.slice(1);
    return base==='/'?'/'+h:base;
  }
  function vista(){
    var v={path:pagina(),title:document.title+(location.hash?' · '+location.hash.slice(1):'')};
    if(!primera)v.referrer='';
    primera=false;envia(v);
  }
  function evento(n){envia({path:n,title:n,event:true,referrer:''});}
  vista();
  window.addEventListener('hashchange',vista);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a,[data-res]');if(!a)return;
    var h=a.href||'';
    if(a.hasAttribute('data-res'))return evento('clic-reservar-plaza');
    if(/utm_campaign=prueba_gratis/.test(h)||a.getAttribute('href')==='/prueba')return evento('clic-prueba-gratis');
    var t=h.match(/^https?:\/\/t\.me\/silenciopositivo_(\w+)/);
    if(t)return evento('clic-telegram-'+t[1].replace('opos','privado'));
    var m=h.match(/^https?:\/\/(?:www\.|m\.)?(t\.me|instagram|tiktok|youtube|facebook|wa\.me)/);
    if(m)evento('clic-'+m[1].replace('t.me','telegram').replace('wa.me','whatsapp'));
  },true);
  /* formulario enviado de verdad (el servidor responde ok); no se envía ningún dato del formulario */
  var f0=window.fetch;
  window.fetch=function(u,o){
    var p=f0.apply(this,arguments);
    if(o&&o.method==='POST'&&/script\.google\.com/.test(String(u)))
      p.then(function(r){return r.clone().json();}).then(function(j){if(j&&j.ok)evento('formulario-enviado'+pagina());}).catch(function(){});
    return p;
  };
  var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';
  s.onload=function(){cola.splice(0).forEach(function(v){window.goatcounter.count(v);});};
  document.head.appendChild(s);
})();
