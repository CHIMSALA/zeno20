// ZENO20 catalogue — customer-facing website
const WHATSAPP_NUMBER = '8618672558124';
const CATEGORIES = ['All categories','Electronics','Fashion','Home & Living','Accessories','Phones & Gadgets','Shoes & Bags','Beauty & Personal Care'];
const DEMO_PRODUCTS = [
  {id:'demo-1',name:'Wireless Headphones',category:'Electronics',price:85000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-2',name:'Classic Everyday Watch',category:'Accessories',price:120000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-3',name:'Minimal Crossbody Bag',category:'Shoes & Bags',price:68000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-4',name:'Smartphone',category:'Phones & Gadgets',price:450000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-5',name:'Modern Table Lamp',category:'Home & Living',price:95000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-6',name:'Casual Streetwear Set',category:'Fashion',price:110000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-7',name:'Skincare Essentials Set',category:'Beauty & Personal Care',price:75000,description:'A sample listing. Replace with your product details.',images:[]},
  {id:'demo-8',name:'Portable Bluetooth Speaker',category:'Electronics',price:99000,description:'A sample listing. Replace with your product details.',images:[]}
];
let PRODUCTS=[...DEMO_PRODUCTS], activeCategory='All categories';
const $=id=>document.getElementById(id);
function money(value){return 'TSh '+Number(value).toLocaleString('en-US');}
function productImages(p){if(Array.isArray(p.images)&&p.images.length)return p.images;if(p.image)return [p.image];return [];}
function whatsappUrl(p){const msg=`Hello ZENO20, I would like to enquire about: ${p.name}. Listed price: ${money(p.price)}. Is it available?`;return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;}
function openGallery(photos,name,start=0){
  if(!photos.length)return;
  let index=start;
  const overlay=document.createElement('div');
  overlay.className='z20-gallery-overlay';
  overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',name+' photo gallery');
  overlay.innerHTML=`<div class="z20-gallery"><button class="z20-gallery-close" aria-label="Close gallery">×</button><button class="z20-gallery-arrow z20-gallery-prev" aria-label="Previous photo">‹</button><img class="z20-gallery-main" alt=""><button class="z20-gallery-arrow z20-gallery-next" aria-label="Next photo">›</button><div class="z20-gallery-caption"></div><div class="z20-gallery-thumbs"></div></div>`;
  document.body.appendChild(overlay);
  const main=overlay.querySelector('.z20-gallery-main'),caption=overlay.querySelector('.z20-gallery-caption'),thumbs=overlay.querySelector('.z20-gallery-thumbs');
  function show(n){index=(n+photos.length)%photos.length;main.src=photos[index];main.alt=name+' — photo '+(index+1);caption.textContent=name+' · '+(index+1)+' / '+photos.length;thumbs.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===index));}
  photos.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.className='z20-gallery-thumb';const im=document.createElement('img');im.src=src;im.alt='View photo '+(i+1);b.appendChild(im);b.addEventListener('click',()=>show(i));thumbs.appendChild(b);});
  overlay.querySelector('.z20-gallery-close').onclick=()=>overlay.remove();
  overlay.querySelector('.z20-gallery-prev').onclick=()=>show(index-1);
  overlay.querySelector('.z20-gallery-next').onclick=()=>show(index+1);
  overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove();});
  const keyHandler=e=>{if(e.key==='Escape'){overlay.remove();document.removeEventListener('keydown',keyHandler);}if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1);};
  document.addEventListener('keydown',keyHandler);
  show(index);
}
function renderCategories(){
  const wrap=$('categoryList');wrap.innerHTML='';
  CATEGORIES.forEach(cat=>{const b=document.createElement('button');b.type='button';b.className='category-chip'+(activeCategory===cat?' active':'');b.textContent=cat;b.setAttribute('aria-pressed',String(activeCategory===cat));b.onclick=()=>{activeCategory=cat;renderCategories();renderProducts();};wrap.appendChild(b);});
}
function renderProducts(){
  const q=$('searchInput').value.trim().toLowerCase();
  const filtered=PRODUCTS.filter(p=>(activeCategory==='All categories'||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.description||''}`).toLowerCase().includes(q));
  const grid=$('productGrid');grid.innerHTML='';
  $('resultCount').textContent=`${filtered.length} ${filtered.length===1?'item':'items'}`;$('emptyState').hidden=filtered.length!==0;
  filtered.forEach(p=>{
    const card=document.createElement('article');card.className='product-card';
    const image=document.createElement('div');image.className='product-image';
    const photos=productImages(p);
    if(photos.length){
      const img=document.createElement('img');img.src=photos[0];img.alt=p.name;img.loading='lazy';img.onerror=()=>{image.innerHTML='<span class="image-placeholder">Z20</span>';};image.appendChild(img);
      if(photos.length>1){const count=document.createElement('button');count.type='button';count.className='photo-count';count.textContent='VIEW ALL '+photos.length+' PHOTOS';count.onclick=()=>openGallery(photos,p.name);image.appendChild(count);}
      image.style.cursor='zoom-in';image.title='View product photos';image.addEventListener('click',()=>openGallery(photos,p.name));
    }else{const ph=document.createElement('span');ph.className='image-placeholder';ph.textContent='Z20';image.appendChild(ph);}
    const info=document.createElement('div');info.className='product-info';
    const cat=document.createElement('div');cat.className='product-category';cat.textContent=p.category;
    const name=document.createElement('h3');name.className='product-name';name.textContent=p.name;
    const desc=document.createElement('p');desc.className='product-description';desc.textContent=p.description||'';
    const bottom=document.createElement('div');bottom.className='product-bottom';
    const price=document.createElement('strong');price.className='product-price';price.textContent=money(p.price);
    const link=document.createElement('a');link.className='inquire-button';link.textContent='ENQUIRE ↗';link.href=whatsappUrl(p);link.target='_blank';link.rel='noopener noreferrer';
    bottom.append(price,link);info.append(cat,name,desc,bottom);card.append(image,info);grid.appendChild(card);
  });
}
async function loadPublishedProducts(){
  try{const response=await fetch(`products.json?v=${Date.now()}`,{cache:'no-store'});if(!response.ok)throw new Error('Product list not published yet.');const data=await response.json();if(Array.isArray(data))PRODUCTS=data;}
  catch(error){console.info('ZENO20: Showing starter catalogue until products are published.',error);}
  renderProducts();
}
function init(){
  $('year').textContent=new Date().getFullYear();$('searchInput').addEventListener('input',renderProducts);
  const menu=$('menuToggle');menu.addEventListener('click',()=>{const open=$('mobileNav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
  $('mobileNav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('mobileNav').classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}));
  $('footerWhatsapp').href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello ZENO20, I would like to make an enquiry.')}`;
  renderCategories();loadPublishedProducts();
}
document.addEventListener('DOMContentLoaded',init);
