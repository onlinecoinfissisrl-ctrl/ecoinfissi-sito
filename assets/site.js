(function(){
var b=document.querySelector('.rburger'),m=document.getElementById('menu-mobile');
function apri(){m.hidden=false;document.body.style.overflow='hidden';b.setAttribute('aria-expanded','true');}
function chiudi(){m.hidden=true;document.body.style.overflow='';b.setAttribute('aria-expanded','false');}
if(b&&m){b.addEventListener('click',apri);m.querySelector('.mm-close').addEventListener('click',chiudi);
m.addEventListener('click',function(e){if(e.target.closest('a'))chiudi();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)chiudi();});}
document.querySelectorAll('form[data-richiesta]').forEach(function(f){
f.addEventListener('submit',function(e){e.preventDefault();
var d=[];f.querySelectorAll('input,select,textarea').forEach(function(el){
if(el.type==='checkbox'||el.type==='radio'||el.type==='submit'||!el.value)return;
var l=el.closest('label');d.push((l?l.firstChild.textContent.trim():el.name)+': '+el.value);});
var testo='Richiesta dal sito ECOINFISSI\n\n'+d.join('\n');
window.location.href='mailto:ecoinfissi.tartaglia@gmail.com?subject='+encodeURIComponent('Richiesta sopralluogo dal sito')+'&body='+encodeURIComponent(testo);
var ok=f.querySelector('.form-ok');if(ok)ok.style.display='block';});});
})();