const switcher=document.getElementById('langSwitch');
let language='fr';
function setLanguage(lang){
  language=lang;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-fr][data-en]').forEach(el=>{el.textContent=el.dataset[lang]});
  switcher.textContent=lang==='fr'?'EN':'FR';
}
switcher.addEventListener('click',()=>setLanguage(language==='fr'?'en':'fr'));
document.getElementById('year').textContent=new Date().getFullYear();
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
