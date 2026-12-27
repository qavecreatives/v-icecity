/* Shows the language chosen in the app. Without this script both languages are on the page, one after the other. */
{
const all=[...document.querySelectorAll('main[lang]')],btns=[...document.querySelectorAll('[data-lang]')];
let lang='en';try{lang=JSON.parse(localStorage.getItem('vice:lang'))||lang}catch(e){}
function set(l){lang=l;document.documentElement.lang=l;document.title=all.find(m=>m.lang===l).dataset.title;
  all.forEach(m=>m.hidden=m.lang!==l);btns.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset[l])}
btns.forEach(b=>b.onclick=()=>{set(b.dataset.lang);try{localStorage.setItem('vice:lang',JSON.stringify(b.dataset.lang))}catch(e){}});
document.querySelector('.seg').hidden=false;set(lang==='pl'?'pl':'en');
/* a link to one part has to find that part in the language on show */
const jump=()=>{const id=location.hash.slice(1);if(id)document.getElementById(lang==='pl'?id+'-pl':id)?.scrollIntoView()};
addEventListener('hashchange',jump);jump();
/* back to the map as it was, rather than loading the app again */
document.querySelector('.back').onclick=e=>{let same=false;try{same=new URL(document.referrer).pathname.replace('index.html','')===new URL('./',location.href).pathname}catch(x){}if(same&&history.length>1){e.preventDefault();history.back()}};
}
