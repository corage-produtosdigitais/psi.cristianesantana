
var JARDIM={key:'cs_jardim',
 lista:function(){try{return JSON.parse(localStorage.getItem(this.key)||'[]')}catch(e){return[]}},
 planta:function(t){var l=this.lista();l.push({t:t,d:Date.now()});if(l.length>150)l=l.slice(-150);try{localStorage.setItem(this.key,JSON.stringify(l))}catch(e){}},
 cores:{resp:'#8f86b8',check:'#c49a5a',anc:'#c0765a',corpo:'#d49aa0',roda:'#6f9c97',des:'#f3e6c8'}
};
function toast(t){var e=document.getElementById('toast');if(!e)return;e.textContent=t;e.classList.add('on');setTimeout(function(){e.classList.remove('on')},2600)}
function plantou(t){JARDIM.planta(t);toast('Uma flor nova nasceu no seu jardim')}
