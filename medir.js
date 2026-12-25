/* Uso de la web (GoatCounter, sin cookies ni datos personales): hasta dónde se baja y qué se pulsa.
   Eventos: «scroll 50 % · /precios» y «clic · /precios · Quiero este pack». Se carga después de contador.js. */
(function(){
  function pag(){var b=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'/'),h=location.hash.slice(1);return b==='/'?'/'+h:b;}
  var cola=[];
  function ev(n){cola.push(n);}
  setInterval(function(){                          // de uno en uno: GoatCounter admite 4 por segundo
    if(cola.length&&window.goatcounter&&window.goatcounter.count){var n=cola.shift();window.goatcounter.count({path:n,title:n,event:true,referrer:''});}
  },300);
  var hecho={},t=0,cambio=Date.now();
  window.addEventListener('hashchange',function(){cambio=Date.now();});
  window.addEventListener('scroll',function(){
    if(t)return;t=setTimeout(function(){
      t=0;if(Date.now()-cambio<800||scrollY<40)return;
      var p=pag(),r=(scrollY+innerHeight)/document.documentElement.scrollHeight*100;
      [25,50,75,95].forEach(function(m){var k=m+p;if(r>=m&&!hecho[k]){hecho[k]=1;ev('scroll '+(m===95?100:m)+' % · '+p);}});
    },250);
  },{passive:true});
  var visto={};
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('a,button,summary');if(!b)return;
    var x=(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,45);if(!x)return;
    var k='clic · '+pag()+' · '+x;if(visto[k])return;visto[k]=1;ev(k);
  },true);
})();
