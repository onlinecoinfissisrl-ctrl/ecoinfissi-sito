(function(){
var b=document.querySelector('.rburger'),m=document.getElementById('menu-mobile');
function apri(){m.hidden=false;document.body.style.overflow='hidden';b.setAttribute('aria-expanded','true');}
function chiudi(){m.hidden=true;document.body.style.overflow='';b.setAttribute('aria-expanded','false');}
if(b&&m){b.addEventListener('click',apri);m.querySelector('.mm-close').addEventListener('click',chiudi);
m.addEventListener('click',function(e){if(e.target.closest('a'))chiudi();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)chiudi();});}
document.querySelectorAll('form[data-richiesta]').forEach(function(f){
var via='wa';f.querySelectorAll('button[data-via]').forEach(function(b){b.addEventListener('click',function(){via=b.getAttribute('data-via');});});
f.addEventListener('submit',function(e){e.preventDefault();
if(e.submitter&&e.submitter.getAttribute('data-via'))via=e.submitter.getAttribute('data-via');
var d=[];f.querySelectorAll('input,select,textarea').forEach(function(el){
if(el.type==='checkbox'||el.type==='radio'||el.type==='submit'||!el.value.trim())return;
var l=el.closest('label');d.push((l?l.firstChild.textContent.trim():el.name)+': '+el.value.trim());});
var testo='Richiesta dal sito ECOINFISSI\n\n'+d.join('\n'),ok=f.querySelector('.form-ok');
if(via==='wa'){window.open('https://wa.me/393335620167?text='+encodeURIComponent(testo),'_blank','noopener');}
else{window.location.href='mailto:ecoinfissi.tartaglia@gmail.com?subject='+encodeURIComponent('Richiesta sopralluogo dal sito')+'&body='+encodeURIComponent(testo);}
if(ok){ok.textContent=via==='wa'?'Si è aperto WhatsApp con la richiesta già scritta: premi Invia. Se non si apre, chiamaci al 333 562 0167.':'Si è aperta la tua app email con la richiesta già scritta: premi Invia. Se non si apre, usa WhatsApp o chiamaci al 333 562 0167.';ok.style.display='block';}});});
})();
