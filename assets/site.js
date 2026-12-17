(()=>{const all=window.MORPHEUS_TEXT;const select=document.querySelector('#language');if(!all||!select)return;const key='morpheus-site-language';function normalize(x){const l=(x||'').toLowerCase();if(l.startsWith('zh'))return /hant|tw|hk|mo/.test(l)?'zh-Hant':'zh-Hans';for(const k of ['ja','de','ko','en'])if(l.startsWith(k))return k;return null}let saved;try{saved=localStorage.getItem(key)}catch{}const query=new URLSearchParams(location.search).get('lang');function apply(l,save){if(!all[l])l='en';const d=all[l];document.documentElement.lang=l;select.value=l;document.querySelectorAll('img[data-alt]').forEach(img=>img.alt=d[img.dataset.alt]);document.querySelectorAll('.tulip img').forEach(img=>img.alt=d.tulipAlt);document.querySelectorAll('[data-i18n]').forEach(el=>{const v=d[el.dataset.i18n];if(v)el.textContent=v});document.title='Morpheus Player — '+(document.body.dataset.page==='privacy'?d.privacy:document.body.dataset.page==='support'?d.support:document.body.dataset.page==='guide'?d.g0:d.g1+' '+d.g2);const meta=document.querySelector('meta[name=description]');if(meta)meta.content=document.body.dataset.page==='privacy'?d.privacyDesc:document.body.dataset.page==='support'?d.supportDesc:document.body.dataset.page==='guide'?d.g6:d.g3;document.querySelectorAll('figure img').forEach(img=>{const cap=img.parentElement.querySelector('figcaption');if(cap)img.alt=cap.textContent});if(save){try{localStorage.setItem(key,l)}catch{}}document.querySelectorAll('a[href*=".html"]').forEach(a=>{
 const url=new URL(a.href);url.searchParams.set('lang',l);a.href=url.href
})
}
apply(all[query]?query:all[saved]?saved:(navigator.languages||[navigator.language]).map(normalize).find(Boolean)||'en',true);
select.addEventListener('change',()=>{
 const url=new URL(location.href);url.searchParams.set('lang',select.value);
 history.replaceState(null,'',url);apply(select.value,true)
});
})();
function revealTopic(){
 const topic=document.getElementById(location.hash.slice(1));
 if(topic?.tagName==='DETAILS'){
  topic.open=true;
  requestAnimationFrame(()=>topic.scrollIntoView({block:'start'}));
 }
}
addEventListener('hashchange',revealTopic);
revealTopic();
const views=document.querySelectorAll('.scope button');
views.forEach((choice,index)=>choice.addEventListener('click',()=>{
 document.querySelector('.scope').classList.toggle('full',index===1);
 views.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
}));
