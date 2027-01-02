// ZENO20 catalogue — customer-facing website
const WHATSAPP_NUMBER = '8618672558124';
const CATEGORIES = ['All categories','Electronics','Fashion','Home & Living','Accessories','Phones & Gadgets','Shoes & Bags','Beauty & Personal Care','Sports & Outdoors'];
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
let PRICING={cnyToTzs:0,markupPercent:20,minProfitTzs:2000,roundToTzs:500};
const $=id=>document.getElementById(id);
function getSellingPrice(product){
  const cny=Number(product.supplierPriceCny),rate=Number(PRICING.cnyToTzs);
  if(Number.isFinite(cny)&&cny>0&&Number.isFinite(rate)&&rate>0){
    const cost=cny*rate;
    const target=Math.max(cost*(1+Number(PRICING.markupPercent||0)/100),cost+Number(PRICING.minProfitTzs||0));
    const step=Math.max(1,Number(PRICING.roundToTzs)||1);
    return Math.ceil(target/step)*step;
  }
  return Number(product.price)||0;
}
function money(value){return 'TSh '+Number(value).toLocaleString('en-US');}
function productImages(p){if(Array.isArray(p.images)&&p.images.length)return p.images;if(p.image)return [p.image];return [];}
function whatsappUrl(p){const msg=`Hello ZENO20, I would like to enquire about: ${p.name}. Listed price: ${money(getSellingPrice(p))}. Is it available?`;return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;}
function openProductDetails(product){
  const photos=productImages(product);
  let index=0;
  const overlay=document.createElement('div');
  overlay.className='z20-detail-overlay';
  overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',product.name+' details');
  overlay.innerHTML=`<section class="z20-detail-panel">
    <button class="z20-detail-close" aria-label="Close product details">×</button>
    <div class="z20-detail-layout">
      <div class="z20-detail-gallery">
        <div class="z20-detail-photo-wrap">
          <button class="z20-detail-arrow z20-detail-prev" aria-label="Previous photo">‹</button>
          <img class="z20-detail-main-photo" alt="">
          <button class="z20-detail-arrow z20-detail-next" aria-label="Next photo">›</button>
        </div>
        <div class="z20-detail-thumbs"></div>
        <div class="z20-detail-photo-count"></div>
      </div>
      <div class="z20-detail-info">
        <div class="z20-detail-category"></div>
        <h2 class="z20-detail-name"></h2>
        <div class="z20-detail-price"></div>
        <div class="z20-detail-description"></div>
        <a class="z20-detail-enquire" target="_blank" rel="noopener noreferrer">ENQUIRE ON WHATSAPP ↗</a>
        <p class="z20-detail-note">Product price only. Shipping is quoted separately.</p>
      </div>
    </div>
  </section>`;
  document.body.appendChild(overlay);
  const main=overlay.querySelector('.z20-detail-main-photo');
  const thumbs=overlay.querySelector('.z20-detail-thumbs');
  const photoCount=overlay.querySelector('.z20-detail-photo-count');
  const prev=overlay.querySelector('.z20-detail-prev'),next=overlay.querySelector('.z20-detail-next');
  overlay.querySelector('.z20-detail-category').textContent=product.category||'';
  overlay.querySelector('.z20-detail-name').textContent=product.name||'';
  overlay.querySelector('.z20-detail-price').textContent=money(getSellingPrice(product));
  const weight=Number(product.estimatedWeightKg);
  if(Number.isFinite(weight)&&weight>0){
    const weightLine=document.createElement('p');
    weightLine.className='z20-detail-weight';
    weightLine.textContent='Estimated packed weight: From '+weight.toLocaleString('en-US',{maximumFractionDigits:2})+' kg';
    const weightNote=document.createElement('p');
    weightNote.className='z20-detail-weight-note';
    weightNote.textContent='Estimate only. Final chargeable weight is confirmed by the cargo company.';
    const priceEl=overlay.querySelector('.z20-detail-price');
    priceEl.insertAdjacentElement('afterend',weightLine);
    weightLine.insertAdjacentElement('afterend',weightNote);
  }
  overlay.querySelector('.z20-detail-description').textContent=product.description||'No additional description provided.';
  overlay.querySelector('.z20-detail-enquire').href=whatsappUrl(product);
  function show(n){
    if(!photos.length){main.style.display='none';prev.style.display='none';next.style.display='none';photoCount.textContent='No photos available';return;}
    index=(n+photos.length)%photos.length;main.src=photos[index];main.alt=product.name+' — photo '+(index+1);
    photoCount.textContent='PHOTO '+(index+1)+' OF '+photos.length;
    thumbs.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===index));
    prev.style.display=photos.length>1?'block':'none';next.style.display=photos.length>1?'block':'none';
  }
  photos.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.className='z20-detail-thumb';const im=document.createElement('img');im.src=src;im.alt='View photo '+(i+1);b.appendChild(im);b.onclick=()=>show(i);thumbs.appendChild(b);});
  prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
  const close=()=>{overlay.remove();document.removeEventListener('keydown',keys);};
  overlay.querySelector('.z20-detail-close').onclick=close;
  overlay.addEventListener('click',e=>{if(e.target===overlay)close();});
  const keys=e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1);};
  document.addEventListener('keydown',keys);
  show(0);
}
function renderCategories(){
  const wrap=$('categoryList');wrap.innerHTML='';
  const select=document.createElement('select');
  select.className='category-dropdown';
  select.setAttribute('aria-label','Browse all product categories');
  CATEGORIES.forEach(cat=>{
    const option=document.createElement('option');
    option.value=cat;option.textContent=cat;option.selected=activeCategory===cat;
    select.appendChild(option);
  });
  select.value=activeCategory;
  select.addEventListener('change',()=>{
    activeCategory=select.value;
    renderCategories();
    renderProducts();
  });
  const chips=document.createElement('div');
  chips.className='category-chips';
  CATEGORIES.forEach(cat=>{
    const b=document.createElement('button');
    b.type='button';
    b.className='category-chip'+(activeCategory===cat?' active':'');
    b.textContent=cat;
    b.setAttribute('aria-pressed',String(activeCategory===cat));
    b.onclick=()=>{activeCategory=cat;renderCategories();renderProducts();};
    chips.appendChild(b);
  });
  wrap.append(select,chips);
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
      if(photos.length>1){const count=document.createElement('span');count.className='photo-count';count.textContent=photos.length+' PHOTOS';image.appendChild(count);}
      image.style.cursor='pointer';
    }else{const ph=document.createElement('span');ph.className='image-placeholder';ph.textContent='Z20';image.appendChild(ph);}
    const info=document.createElement('div');info.className='product-info';
    const cat=document.createElement('div');cat.className='product-category';cat.textContent=p.category;
    const name=document.createElement('h3');name.className='product-name';name.textContent=p.name;
    const bottom=document.createElement('div');bottom.className='product-bottom';
    const weight=Number(p.estimatedWeightKg);
    let weightLine=null;
    if(Number.isFinite(weight)&&weight>0){weightLine=document.createElement('p');weightLine.className='product-estimated-weight';weightLine.textContent='Estimated packed weight: From '+weight.toLocaleString('en-US',{maximumFractionDigits:2})+' kg';}
    const price=document.createElement('strong');price.className='product-price';price.textContent=money(getSellingPrice(p));
    const details=document.createElement('button');details.type='button';details.className='product-details-button';details.textContent='VIEW DETAILS';details.setAttribute('aria-label','View details for '+p.name);details.onclick=()=>openProductDetails(p);
    const link=document.createElement('a');link.className='inquire-button';link.textContent='ENQUIRE ↗';link.href=whatsappUrl(p);link.target='_blank';link.rel='noopener noreferrer';
    bottom.append(price,details,link);info.append(cat,name);if(weightLine)info.appendChild(weightLine);info.append(bottom);card.append(image,info);card.classList.add('product-card-clickable');card.setAttribute('tabindex','0');card.setAttribute('role','button');card.setAttribute('aria-label','View '+p.name+' photos and details');card.addEventListener('click',e=>{if(e.target.closest('a,button'))return;openProductDetails(p);});card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProductDetails(p);}});grid.appendChild(card);
  });
}
async function loadPublishedProducts(){
  try{const response=await fetch(`pricing.json?v=${Date.now()}`,{cache:'no-store'});if(response.ok){const settings=await response.json();PRICING={...PRICING,...settings};}}
  catch(error){console.info('ZENO20: Using default pricing settings.',error);}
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
