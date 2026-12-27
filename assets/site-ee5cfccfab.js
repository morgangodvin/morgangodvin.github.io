if (['https:','http:'].includes(location.protocol)) {
 document.querySelectorAll('.episodeEmbed').forEach(t=>{ t.previousElementSibling.replaceWith(t.content.cloneNode(true)); t.remove() });
}
if(document.querySelector('.route.index')){
 function legacyLink(){
  if(['#about','#beats','#cv'].includes(location.hash)) location.replace('about.html'+location.hash);
  if(['#contact-form','#cf-name','#cf-email','#cf-message'].includes(location.hash)) location.replace('#connect');
 }
 legacyLink();
 window.addEventListener('hashchange',legacyLink);
}
document.querySelectorAll('.mast').forEach(h=>{
 const b=h.querySelector('.menuToggle'), n=h.querySelector('nav'), small=matchMedia('(max-width:1080px)');
 b.hidden=false;
 n.id=h.parentNode.id+'-nav';
 b.setAttribute('aria-controls',n.id);
 function expand(open){
  b.setAttribute('aria-expanded',String(open)); b.textContent=open?'Close':'Menu';
  n.hidden=small.matches&&!open;
 }
 expand(false);
 b.addEventListener('click',()=>expand(n.hidden));
 n.addEventListener('click',e=>{if(e.target.closest('a'))expand(false)});
 h.addEventListener('keydown',e=>{if(e.key==='Escape'&&small.matches&&!n.hidden){expand(false);b.focus()}});
 h.addEventListener('focusout',e=>{if(e.relatedTarget&&!h.contains(e.relatedTarget))expand(false)});
 document.addEventListener('click',e=>{if(!h.contains(e.target))expand(false)});
 window.addEventListener('hashchange',()=>expand(false));
 small.addEventListener('change',()=>expand(false));
});
document.querySelectorAll('[data-copy]').forEach(b=>{b.addEventListener('click',async()=>{const p=document.getElementById(b.dataset.copy);try{await navigator.clipboard.writeText(p.textContent);b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent=document.execCommand('copy')?'Copied':'Select text to copy'}setTimeout(()=>b.textContent='Copy bio',2500)})})
