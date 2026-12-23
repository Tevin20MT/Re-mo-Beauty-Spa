const menu=document.querySelector('.menu');menu?.addEventListener('click',()=>{const open=document.querySelector('nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});document.querySelector('#year').textContent=new Date().getFullYear();const form=document.querySelector('#booking');if(form){const date=form.elements.date;const now=new Date();date.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;const service=new URLSearchParams(location.search).get('service');if(service&&Array.from(form.elements.service.options).some(o=>o.value===service))form.elements.service.value=service;form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Hello Re’Mo Beauty Spa, I would like to request an appointment.
Name: ${d.get('name')}
Treatment: ${d.get('service')}
Preferred date: ${d.get('date')}
Preferred time: ${d.get('time')}
Area: ${d.get('area')}
Notes: ${d.get('notes')||'None'}
Please confirm availability and pricing.`;location.href='https://wa.me/27762477720?text='+encodeURIComponent(msg);});}const dialog=document.querySelector('#lightbox');if(dialog){document.querySelectorAll('[data-image]').forEach(b=>b.addEventListener('click',()=>{const img=dialog.querySelector('img');img.src=b.dataset.image;img.alt=b.querySelector('img').alt;dialog.showModal();}));dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});}
const backToTop = document.createElement('a');
backToTop.href = '#top';
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Return to top');
backToTop.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l7-7 7 7M12 4v16"/></svg>';
document.body.append(backToTop);

function updateBackToTop() {
  backToTop.hidden = window.scrollY < 200;
}
updateBackToTop();
window.addEventListener('scroll', updateBackToTop, { passive: true });
