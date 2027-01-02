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
let PRODUCTS=[...DEMO_PRODUCTS], activeCategory='All categories',CNY_TO_TZS=0,ROUND_TO_TZS=500;

const $=id=>document.getElementById(id);
function getSellingPrice(product){const cny=Number(product.sellingPriceCny);if(cny>0&&CNY_TO_TZS>0){const raw=cny*CNY_TO_TZS;const step=ROUND_TO_TZS===1000?1000:500;return Math.ceil(raw/step)*step;}return Number(product.price)||0;}
function money(value){return 'TSh '+Number(value).toLocaleString('en-US');}
function productImages(p){if(Array.isArray(p.images)&&p.images.length)return p.images;if(p.image)return [p.image];return [];}
function getProductChoices(p){
 const d=String(p.description||'');let sizes=[];
 const m=d.match(/Available Sizes?:\s*([^\n]+)/i);
 if(m){const raw=m[1].trim();const range=raw.match(/^(\d+)\s*[-–]\s*(\d+)$/);if(range){const a=+range[1],b=+range[2];if(b>=a&&b-a<=30)sizes=Array.from({length:b-a+1},(_,i)=>String(a+i));}else sizes=raw.split(/,|\/|\||\band\b/i).map(x=>x.trim().replace(/[.]+$/,'')).filter(Boolean);}
 else{const block=d.match(/(?:^|\n)Sizes\s*\n([\s\S]*?)(?=\n\s*\n|$)/i);if(block)sizes=[...block[1].matchAll(/^\s*([A-Za-z0-9]+)\s*:/gm)].map(x=>x[1]);}
 const cm=d.match(/Available colou?rs?:\s*([^\n]+)/i);const colors=cm?cm[1].split(/,|\/|\||\band\b/i).map(x=>x.trim().replace(/[.]+$/,'')).filter(Boolean):[];
 return {sizes:[...new Set(sizes)],colors:[...new Set(colors)]};
}
function optionText(o){return [o.size?'Size: '+o.size:'',o.color?'Colour: '+o.color:''].filter(Boolean).join(' · ');}
function whatsappUrl(p,o={}){const options=optionText(o);const msg=`Hello ZENO20, I would like to enquire about: ${p.name}. Listed price: ${money(getSellingPrice(p))}.${options?' Selected options: '+options+'.':''} Please confirm availability and the next steps.`;return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;}
function openProductDetails(product){
  const photos=productImages(product);
  const choices=getProductChoices(product),selected={size:'',color:''};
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
        <div class="z20-detail-description"></div><div class="z20-detail-choices"></div>
        <details class="cargo-rates z20-detail-cargo-rates">
          <summary><span>View air cargo rates</span><span class="cargo-rates-toggle" aria-hidden="true">+</span></summary>
          <div class="cargo-rates-content">
            <h4>FLIGHTMODE LOGISTICS · CHINA → TANZANIA</h4>
            <p>Guangzhou &amp; Hong Kong to Dar es Salaam.</p>
            <h4>GENERAL CARGO RATES</h4>
            <div class="cargo-service-grid">
              <div><strong>EXPRESS</strong><b>$16 / kg</b><small>Normal / Hong Kong goods · 1–3 days</small></div>
              <div><strong>STANDARD CARGO</strong><b>$14 / kg</b><small>Normal goods · 5–7 days</small></div>
            </div>
            <h4>EXPRESS ITEM RATES · 1–3 DAYS</h4>
            <div class="cargo-rate-list">
              <div><span>Laptops under 3.8 kg</span><b>$50 each</b></div>
              <div><span>Laptops over 3.8 kg*</span><b>$14 / kg</b></div>
              <div><span>Smartphones &amp; cameras</span><b>$25 each</b></div>
              <div><span>Documents</span><b>$20 each</b></div>
              <div><span>Adult tablets</span><b>$30 each</b></div>
              <div><span>Kids’ tablets*</span><b>$15 / kg</b></div>
              <div><span>Desktops &amp; PlayStations*</span><b>$14 / kg</b></div>
              <div><span>Speakers &amp; professional cameras*</span><b>$14 / kg</b></div>
              <div><span>Smartwatches &amp; AirPods*</span><b>$14 / kg</b></div>
            </div>
            <h4>HONG KONG ROUTE · APPROX. 14 DAYS</h4>
            <div class="cargo-rate-list">
              <div><span>Mobile phones &amp; routers</span><b>$13.50 / kg</b></div>
              <div><span>Customs-declared goods (additional fee)</span><b>$13.50 / kg + $100</b></div>
              <div><span>Other goods with external batteries</span><b>$13.50 / kg</b></div>
              <div><span>Food, medicines &amp; cosmetics</span><b>$14 / kg</b></div>
              <div><span>Fruit, perfumes &amp; supplements</span><b>$14 / kg</b></div>
            </div>
            <p class="cargo-rate-note">* Starred items can also ship via Hong Kong for $14/kg. Food, medicines, cosmetics, fruit, perfumes and supplements require valid import permits before express clearance. Rates are provided by Flightmode Logistics and may depend on the item and route. Confirm the final chargeable weight and fee directly with the cargo company. All cargo charges are separate from the ZENO20 product price.</p>
          </div>
        </details>
        <a class="z20-detail-enquire" target="_blank" rel="noopener noreferrer">ENQUIRE ON WHATSAPP ↗</a>
        <p class="z20-detail-note">Product price only. Shipping is quoted separately.</p>
      </div>
    </div>
  </section>`;
  document.body.appendChild(overlay);
  const detailHistoryKey='z20ProductDetails';
  history.pushState({[detailHistoryKey]:true},'',location.pathname+location.search+'#product-details');
  let closingFromHistory=false;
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
  const choiceWrap=overlay.querySelector('.z20-detail-choices');
  function addChoice(label,values,key){if(!values.length)return;const field=document.createElement('label');field.className='z20-choice-field';const caption=document.createElement('span');caption.textContent=label;const select=document.createElement('select');select.setAttribute('aria-label','Choose '+label.toLowerCase());const ph=document.createElement('option');ph.value='';ph.textContent='Select '+label.toLowerCase();ph.disabled=true;ph.selected=true;select.appendChild(ph);values.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;select.appendChild(o);});select.onchange=()=>{selected[key]=select.value;updateEnquiryLink();};field.append(caption,select);choiceWrap.appendChild(field);}
  addChoice('Size',choices.sizes,'size');addChoice('Colour',choices.colors,'color');
  const enquiry=overlay.querySelector('.z20-detail-enquire');
  function updateEnquiryLink(){enquiry.href=whatsappUrl(product,selected);}
  updateEnquiryLink();
  enquiry.addEventListener('click',e=>{if((choices.sizes.length&&!selected.size)||(choices.colors.length&&!selected.color)){e.preventDefault();choiceWrap.classList.add('z20-choice-required');choiceWrap.scrollIntoView({behavior:'smooth',block:'center'});return;}updateEnquiryLink();});
  const addDetail=document.createElement('button');addDetail.type='button';addDetail.className='z20-detail-add-cart';addDetail.textContent=String(product.availability||'Available')==='Available'?'ADD TO CART':'CURRENTLY '+String(product.availability||'Available').toUpperCase();addDetail.disabled=String(product.availability||'Available')!=='Available';addDetail.onclick=()=>{if((choices.sizes.length&&!selected.size)||(choices.colors.length&&!selected.color)){choiceWrap.classList.add('z20-choice-required');choiceWrap.scrollIntoView({behavior:'smooth',block:'center'});return;}addToCart(product,selected);addDetail.textContent='ADDED TO CART ✓';};
  const cargoRates=overlay.querySelector('.z20-detail-cargo-rates');
  cargoRates.insertAdjacentElement('beforebegin',addDetail);
  function show(n){
    if(!photos.length){main.style.display='none';prev.style.display='none';next.style.display='none';photoCount.textContent='No photos available';return;}
    index=(n+photos.length)%photos.length;main.src=photos[index];main.alt=product.name+' — photo '+(index+1);
    photoCount.textContent='PHOTO '+(index+1)+' OF '+photos.length;
    thumbs.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===index));
    prev.style.display=photos.length>1?'block':'none';next.style.display=photos.length>1?'block':'none';
  }
  main.title='Tap to enlarge photo';main.style.cursor='zoom-in';main.onclick=()=>{const light=document.createElement('div');light.className='z20-image-lightbox';light.innerHTML='<button type="button" aria-label="Close enlarged photo">×</button><img alt="">';light.querySelector('img').src=photos[index];light.querySelector('img').alt=product.name+' enlarged photo';light.querySelector('button').onclick=()=>light.remove();light.onclick=e=>{if(e.target===light)light.remove();};document.body.appendChild(light);};
  photos.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.className='z20-detail-thumb';const im=document.createElement('img');im.src=src;im.alt='View photo '+(i+1);b.appendChild(im);b.onclick=()=>show(i);thumbs.appendChild(b);});
  prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
  const close=(fromHistory=false)=>{if(!overlay.isConnected)return;overlay.remove();document.removeEventListener('keydown',keys);window.removeEventListener('popstate',onPopState);if(!fromHistory&&history.state&&history.state.z20ProductDetails){history.back();}};
  const onPopState=()=>{if(overlay.isConnected)close(true);};
  window.addEventListener('popstate',onPopState,{once:true});
  overlay.querySelector('.z20-detail-close').onclick=()=>close(false);
  overlay.addEventListener('click',e=>{if(e.target===overlay)close(false);});
  const keys=e=>{if(e.key==='Escape')close(false);if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1);};
  document.addEventListener('keydown',keys);
  show(0);
}
const CART_KEY='zeno20_cart_v1';
let CART=[];
function productKey(p,o={}){return String(p.id||p.name)+'|'+(o.size||'')+'|'+(o.color||'');}
function loadCart(){try{const saved=JSON.parse(localStorage.getItem(CART_KEY)||'[]');CART=Array.isArray(saved)?saved:[];}catch(e){CART=[];}}
function saveCart(){try{localStorage.setItem(CART_KEY,JSON.stringify(CART));}catch(e){console.info('Cart could not be saved on this device.');}updateCartCount();}
function updateCartCount(){const count=CART.reduce((n,item)=>n+item.quantity,0);const badge=$('cartCount');if(badge)badge.textContent=String(count);const button=$('cartButton');if(button)button.setAttribute('aria-label','Shopping cart, '+count+' items');}
function addToCart(p,o={}){const key=productKey(p,o),existing=CART.find(item=>item.key===key);if(existing){existing.quantity+=1;}else{CART.push({key,name:p.name,price:getSellingPrice(p),size:o.size||'',color:o.color||'',quantity:1});}saveCart();const button=$('cartButton');if(button){button.classList.add('cart-added');setTimeout(()=>button.classList.remove('cart-added'),650);} }
function openCart(){
  const old=$('z20CartOverlay');if(old)old.remove();
  const overlay=document.createElement('div');overlay.id='z20CartOverlay';overlay.className='z20-cart-overlay';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Your shopping cart');
  const panel=document.createElement('section');panel.className='z20-cart-panel';
  const head=document.createElement('div');head.className='z20-cart-head';const title=document.createElement('h2');title.textContent='Your shopping cart';const close=document.createElement('button');close.type='button';close.className='z20-cart-close';close.textContent='×';close.setAttribute('aria-label','Close cart');head.append(title,close);
  const list=document.createElement('div');list.className='z20-cart-list';
  const footer=document.createElement('div');footer.className='z20-cart-footer';
  panel.append(head,list,footer);overlay.appendChild(panel);document.body.appendChild(overlay);
  const closeCart=()=>overlay.remove();close.onclick=closeCart;overlay.addEventListener('click',e=>{if(e.target===overlay)closeCart();});
  function draw(){
    list.innerHTML='';footer.innerHTML='';
    if(!CART.length){const empty=document.createElement('p');empty.className='z20-cart-empty';empty.textContent='Your cart is empty. Add a few products from the collection.';list.appendChild(empty);return;}
    CART.forEach(item=>{
      const row=document.createElement('article');row.className='z20-cart-item';
      const details=document.createElement('div');details.className='z20-cart-item-info';const name=document.createElement('strong');name.textContent=item.name;const price=document.createElement('span');price.textContent=money(item.price)+' each';const variant=document.createElement('small');variant.textContent=optionText(item);details.append(name);if(variant.textContent)details.appendChild(variant);details.append(price);
      const controls=document.createElement('div');controls.className='z20-cart-controls';
      const minus=document.createElement('button');minus.type='button';minus.textContent='−';minus.setAttribute('aria-label','Reduce quantity');const qty=document.createElement('span');qty.textContent=String(item.quantity);const plus=document.createElement('button');plus.type='button';plus.textContent='+';plus.setAttribute('aria-label','Increase quantity');const remove=document.createElement('button');remove.type='button';remove.className='z20-cart-remove';remove.textContent='Remove';
      minus.onclick=()=>{item.quantity-=1;if(item.quantity<1)CART=CART.filter(x=>x.key!==item.key);saveCart();draw();};
      plus.onclick=()=>{item.quantity+=1;saveCart();draw();};remove.onclick=()=>{CART=CART.filter(x=>x.key!==item.key);saveCart();draw();};
      controls.append(minus,qty,plus,remove);row.append(details,controls);list.appendChild(row);
    });
    const total=CART.reduce((sum,item)=>sum+item.price*item.quantity,0);
    const summary=document.createElement('div');summary.className='z20-cart-total';const label=document.createElement('span');label.textContent='Product total';const amount=document.createElement('strong');amount.textContent=money(total);summary.append(label,amount);
    const note=document.createElement('p');note.className='z20-cart-note';note.textContent='Shipping and delivery fees are not included. They will be confirmed separately.';
    const send=document.createElement('a');send.className='z20-cart-send';send.target='_blank';send.rel='noopener noreferrer';send.textContent='SEND ORDER VIA WHATSAPP ↗';
    const lines=CART.map((item,i)=>(i+1)+'. '+item.name+(optionText(item)?' ('+optionText(item)+')':'')+' — Qty: '+item.quantity+' — '+money(item.price*item.quantity));
    const message='Hello ZENO20, I would like to place an order:\n\n'+lines.join('\n')+'\n\nProduct total: '+money(total)+'\nShipping/delivery fee: To be confirmed separately. Please confirm availability and the next steps.';
    send.href='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(message);
    footer.append(summary,note,send);
  }
  const keys=e=>{if(e.key==='Escape'){closeCart();document.removeEventListener('keydown',keys);}};document.addEventListener('keydown',keys);
  draw();
}
function setupCartButton(){
  const header=document.querySelector('.site-header');if(!header||$('cartButton'))return;
  const button=document.createElement('button');button.type='button';button.id='cartButton';button.className='z20-cart-button';button.innerHTML='<span aria-hidden="true">♧</span> Cart <b id="cartCount">0</b>';button.onclick=openCart;
  const cta=header.querySelector('.header-cta');header.insertBefore(button,cta||null);updateCartCount();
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
  let filtered=PRODUCTS.filter(p=>getSellingPrice(p)>0&&(activeCategory==='All categories'||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.description||''}`).toLowerCase().includes(q)&&(($('availabilityFilter')?.value||'All')==='All'||(p.availability||'Available')===$('availabilityFilter').value));const sort=$('sortFilter')?.value||'newest';if(sort==='price-low')filtered.sort((a,b)=>getSellingPrice(a)-getSellingPrice(b));else if(sort==='price-high')filtered.sort((a,b)=>getSellingPrice(b)-getSellingPrice(a));else if(sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name));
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
    const cat=document.createElement('div');cat.className='product-category';cat.textContent=p.category;const availability=String(p.availability||'Available');const stock=document.createElement('span');stock.className='z20-stock-badge '+(availability==='Out of Stock'?'out':availability==='Coming Soon'?'soon':'');stock.textContent=availability;
    const name=document.createElement('h3');name.className='product-name';name.textContent=p.name;
    const bottom=document.createElement('div');bottom.className='product-bottom';
    const weight=Number(p.estimatedWeightKg);
    let weightLine=null;
    if(Number.isFinite(weight)&&weight>0){weightLine=document.createElement('p');weightLine.className='product-estimated-weight';weightLine.textContent='Estimated packed weight: From '+weight.toLocaleString('en-US',{maximumFractionDigits:2})+' kg';}
    const price=document.createElement('strong');price.className='product-price';price.textContent=money(getSellingPrice(p));
    const details=document.createElement('button');details.type='button';details.className='product-details-button';details.textContent='VIEW DETAILS';details.setAttribute('aria-label','View details for '+p.name);details.onclick=()=>openProductDetails(p);
    const link=document.createElement('button');link.type='button';link.className='inquire-button';link.textContent='ENQUIRE ↗';link.setAttribute('aria-label','Select product options and enquire about '+p.name);link.onclick=()=>openProductDetails(p); 
    bottom.append(price,details,link);info.append(cat,stock,name);if(weightLine)info.appendChild(weightLine);info.append(bottom);card.append(image,info);card.classList.add('product-card-clickable');card.setAttribute('tabindex','0');card.setAttribute('role','button');card.setAttribute('aria-label','View '+p.name+' photos and details');card.addEventListener('click',e=>{if(e.target.closest('a,button'))return;openProductDetails(p);});card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProductDetails(p);}});grid.appendChild(card);
  });
}
async function loadPublishedProducts(){
  try{const rr=await fetch(`exchange-rate.json?v=${Date.now()}`,{cache:'no-store'});if(rr.ok){const rd=await rr.json();CNY_TO_TZS=Number(rd.cnyToTzs)||0;ROUND_TO_TZS=Number(rd.roundToTzs)===1000?1000:500;}}catch(e){console.info('Exchange rate unavailable',e)}
  try{const response=await fetch(`products.json?v=${Date.now()}`,{cache:'no-store'});if(!response.ok)throw new Error('Product list not published yet.');const data=await response.json();if(Array.isArray(data))PRODUCTS=data;}
  catch(error){console.info('ZENO20: Showing starter catalogue until products are published.',error);}
  renderProducts();
}
function init(){
  $('year').textContent=new Date().getFullYear();$('searchInput').addEventListener('input',renderProducts);$('availabilityFilter')?.addEventListener('change',renderProducts);$('sortFilter')?.addEventListener('change',renderProducts);
  const menu=$('menuToggle');menu.addEventListener('click',()=>{const open=$('mobileNav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');});
  $('mobileNav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('mobileNav').classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');}));
  $('footerWhatsapp').href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello ZENO20, I would like to make an enquiry.')}`;
  loadCart();setupCartButton();renderCategories();loadPublishedProducts();
}
document.addEventListener('DOMContentLoaded',init);
