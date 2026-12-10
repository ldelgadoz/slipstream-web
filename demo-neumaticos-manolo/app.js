var $=function(i){return document.getElementById(i)};
var nav=$('nav'),mb=$('mb');
if(mb&&nav){mb.onclick=function(){nav.classList.toggle('open')};nav.addEventListener('click',function(e){if(e.target.tagName==='A')nav.classList.remove('open')})}

var sz=$('sizer');
if(sz)sz.addEventListener('submit',function(e){
  e.preventDefault();
  var w=$('w').value.trim(),p=$('p').value.trim(),r=$('r').value.trim(),t=$('tipo').value;
  var med=(w&&p&&r)?(w+'/'+p+' R'+r):'(aun no se mi medida)';
  var msg='Hola, quiero precio de un neumatico '+t+' medida '+med+'.';
  window.open('https://wa.me/34918833359?text='+encodeURIComponent(msg),'_blank');
});

var tabs=$('tabs');
if(tabs)tabs.addEventListener('click',function(e){
  var b=e.target.closest('button');if(!b)return;
  tabs.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
  var f=b.dataset.f;
  document.querySelectorAll('#wheels .wheel').forEach(function(w){w.hidden=!(f==='all'||w.dataset.g===f)});
});

// Horario: abierto/cerrado segun hora de Madrid
(function(){
  var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
  var g=function(t){return f.find(function(x){return x.type===t}).value};
  var map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6},d=map[g('weekday')],m=parseInt(g('hour'))*60+parseInt(g('minute'));
  var open=d>=1&&d<=5&&((m>=510&&m<810)||(m>=960&&m<1140));
  var dot=$('dot'),tx=$('openTxt');
  if(dot&&tx){dot.className='dot '+(open?'on':'off');
    tx.textContent=open?'Abierto ahora \u00b7 cierra a las '+(m<810?'13:30':'19:00'):'Cerrado ahora \u00b7 L\u2013V 8:30\u201313:30 y 16:00\u201319:00';}
  var row=document.querySelector('#hrs tr[data-d="'+d+'"]');if(row)row.className='today';
})();

