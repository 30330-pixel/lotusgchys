// รูปแตก -> แสดงพื้นหลังสีพาสเทลแทน
document.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.dataset.f){e.target.dataset.f=1;e.target.src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23fbcfe8'/%3E%3C/svg%3E"}},true);
// Lightbox + Modal
const ov=document.createElement('div');
ov.className='fixed inset-0 bg-black/70 hidden items-center justify-center z-50 p-4';
ov.innerHTML='<div id="ovBox" class="relative max-w-3xl w-full"></div>';document.body.appendChild(ov);
const box=ov.firstChild;const closeOv=()=>{ov.classList.add('hidden');ov.classList.remove('flex')};
const openOv=h=>{box.innerHTML=h+'<button class="absolute -top-3 -right-3 bg-white rounded-full w-9 h-9 text-lg shadow" onclick="this.closest(\'#ovBox\').parentNode.click()">✕</button>';ov.classList.remove('hidden');ov.classList.add('flex')};
ov.onclick=e=>{if(e.target===ov||e.target.tagName==='BUTTON')closeOv()};
document.addEventListener('keydown',e=>e.key==='Escape'&&closeOv());
document.querySelectorAll('[data-lightbox]').forEach(i=>i.onclick=()=>openOv(`<img src="${i.src}" alt="${i.alt}" class="w-full max-h-[85vh] object-contain rounded-xl bg-white">`));
document.querySelectorAll('[data-modal]').forEach(b=>b.onclick=()=>{const c=b.closest('.card');
openOv(`<div class="bg-white rounded-2xl overflow-hidden"><img src="${c.querySelector('img').src}" alt="" class="w-full aspect-video object-cover"><div class="p-6"><h3 class="text-xl font-bold text-pink-500">${c.dataset.title}</h3><p class="text-xs text-teal-500 mt-1">${c.dataset.cat}</p><p class="mt-3 text-slate-600">${c.dataset.detail}</p></div></div>`)});
// Filter
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{const f=b.dataset.filter;
document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('bg-pink-300',x===b));
document.querySelectorAll('.card').forEach(c=>c.classList.toggle('hidden',f!=='all'&&c.dataset.cat!==f))});
