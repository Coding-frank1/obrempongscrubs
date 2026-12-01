
const menu=document.querySelector('.hamb'),nav=document.querySelector('.header nav');
if(menu&&nav){menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
// Hero carousel: autoplay, pagination, pause on hover and resume on exit.
const slides=[...document.querySelectorAll('.hero-media .slide')],dots=[...document.querySelectorAll('.hero-media .dots button')],heroMedia=document.querySelector('.hero-media');
if(slides.length){
 let current=Math.max(0,slides.findIndex(s=>s.classList.contains('active'))),timer=null;
 const show=n=>{current=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('active',k===current));dots.forEach((d,k)=>d.classList.toggle('active',k===current))};
 const start=()=>{if(slides.length>1&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){clearInterval(timer);timer=setInterval(()=>show(current+1),4500)}};
 const stop=()=>clearInterval(timer);
 dots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);stop();start()}));
 if(heroMedia){heroMedia.addEventListener('mouseenter',stop);heroMedia.addEventListener('mouseleave',start);heroMedia.addEventListener('focusin',stop);heroMedia.addEventListener('focusout',start)}
 show(current);start();
}
// Accessible gallery lightbox with keyboard and previous/next controls.
const gallery=document.querySelector('.gallery');
if(gallery){
 const figures=[...gallery.querySelectorAll('figure')],items=figures.map(f=>({src:f.querySelector('img').getAttribute('src'),alt:f.querySelector('img').alt}));
 const box=document.createElement('div');box.className='lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Image gallery');
 box.innerHTML='<button class="lb-close" aria-label="Close image viewer">×</button><button class="lb-prev" aria-label="Previous image">‹</button><img alt=""><button class="lb-next" aria-label="Next image">›</button><div class="lb-count" aria-live="polite"></div>';
 document.body.appendChild(box);let active=0;
 const image=box.querySelector('img'),count=box.querySelector('.lb-count');
 const render=()=>{image.src=items[active].src;image.alt=items[active].alt;count.textContent=(active+1)+' / '+items.length};
 const open=n=>{active=n;render();box.classList.add('open');document.body.classList.add('lb-open');box.querySelector('.lb-close').focus()};
 const close=()=>{box.classList.remove('open');document.body.classList.remove('lb-open')};
 const move=d=>{active=(active+d+items.length)%items.length;render()};
 figures.forEach((fig,n)=>{fig.tabIndex=0;fig.setAttribute('role','button');fig.setAttribute('aria-label','Open image '+(n+1));fig.addEventListener('click',()=>open(n));fig.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(n)}})});
 box.querySelector('.lb-close').addEventListener('click',close);box.querySelector('.lb-prev').addEventListener('click',()=>move(-1));box.querySelector('.lb-next').addEventListener('click',()=>move(1));
 box.addEventListener('click',e=>{if(e.target===box)close()});
 document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
}
const quote=document.querySelector('#quote-form');
if(quote){quote.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(quote);const msg=`Hello Obrempong Customized Scrubs. I would like a bulk quotation.\nOrganisation: ${d.get('organisation')}\nContact person: ${d.get('name')}\nQuantity: ${d.get('quantity')}\nRequirements: ${d.get('details')}\nDelivery location: ${d.get('location')}`;window.open('https://wa.me/233554748658?text='+encodeURIComponent(msg),'_blank')})}
