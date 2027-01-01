
// ZENO20 catalogue — customer-facing website
const WHATSAPP_NUMBER = '8618672558124';

const CATEGORIES = [
  'All categories',
  'Electronics',
  'Fashion',
  'Home & Living',
  'Accessories',
  'Phones & Gadgets',
  'Shoes & Bags',
  'Beauty & Personal Care'
];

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

let PRODUCTS = [...DEMO_PRODUCTS];
let activeCategory = 'All categories';

const $ = id => document.getElementById(id);

function money(value) {
  return 'TSh ' + Number(value).toLocaleString('en-US');
}

function productImages(product) {
  if (Array.isArray(product.images) && product.images.length) {
    return product.images;
  }
  if (product.image) return [product.image];
  return [];
}

function whatsappUrl(product) {
  const msg = `Hello ZENO20, I would like to enquire about: ${product.name}. Listed price: ${money(product.price)}. Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function renderCategories() {
  const wrap = $('categoryList');
  wrap.innerHTML = '';

  CATEGORIES.forEach(cat => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'category-chip' + (activeCategory === cat ? ' active' : '');
    b.textContent = cat;
    b.setAttribute('aria-pressed', String(activeCategory === cat));

    b.onclick = () => {
      activeCategory = cat;
      renderCategories();
      renderProducts();
    };

    wrap.appendChild(b);
  });
}

function renderProducts() {
  const q = $('searchInput').value.trim().toLowerCase();

  const filtered = PRODUCTS.filter(p =>
    (activeCategory === 'All categories' || p.category === activeCategory) &&
    (`${p.name} ${p.category} ${p.description || ''}`).toLowerCase().includes(q)
  );

  const grid = $('productGrid');
  grid.innerHTML = '';

  $('resultCount').textContent =
    `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;

  $('emptyState').hidden = filtered.length !== 0;

  filtered.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const image = document.createElement('div');
    image.className = 'product-image';

    const photos = productImages(p);

    if (photos.length) {
      const img = document.createElement('img');
      img.src = photos[0];
      img.alt = p.name;
      img.loading = 'lazy';

      img.onerror = () => {
        image.innerHTML = '<span class="image-placeholder">Z20</span>';
      };

      image.appendChild(img);

      if (photos.length > 1) {
        const count = document.createElement('span');
        count.textContent = `${photos.length} photos`;
        count.style.cssText =
          'position:absolute;right:10px;bottom:10px;background:#173f35;color:#fff;padding:6px 9px;font:9px Arial,sans-serif';
        image.appendChild(count);
      }
    } else {
      const ph = document.createElement('span');
      ph.className = 'image-placeholder';
      ph.textContent = 'Z20';
      image.appendChild(ph);
    }

    const info = document.createElement('div');
    info.className = 'product-info';

    const cat = document.createElement('div');
    cat.className = 'product-category';
    cat.textContent = p.category;

    const name = document.createElement('h3');
    name.className = 'product-name';
    name.textContent = p.name;

    const desc = document.createElement('p');
    desc.className = 'product-description';
    desc.textContent = p.description || '';

    const bottom = document.createElement('div');
    bottom.className = 'product-bottom';

    const price = document.createElement('strong');
    price.className = 'product-price';
    price.textContent = money(p.price);

    const link = document.createElement('a');
    link.className = 'inquire-button';
    link.textContent = 'ENQUIRE ↗';
    link.href = whatsappUrl(p);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    bottom.append(price, link);
    info.append(cat, name, desc, bottom);
    card.append(image, info);
    grid.appendChild(card);
  });
}

async function loadPublishedProducts() {
  try {
    const response = await fetch(
      `products.json?v=${Date.now()}`,
      { cache: 'no-store' }
    );

    if (!response.ok) {
      throw new Error('Product list not published yet.');
    }

    const data = await response.json();

    if (Array.isArray(data)) {
      PRODUCTS = data;
    }
  } catch (error) {
    console.info(
      'ZENO20: Showing starter catalogue until products are published.',
      error
    );
  }

  renderProducts();
}

function init() {
  $('year').textContent = new Date().getFullYear();

  $('searchInput').addEventListener('input', renderProducts);

  const menu = $('menuToggle');

  menu.addEventListener('click', () => {
    const open = $('mobileNav').classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  $('mobileNav').querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      $('mobileNav').classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
    })
  );

  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello ZENO20, I would like to make an enquiry.')}`;

  $('footerWhatsapp').href = wa;

  renderCategories();
  loadPublishedProducts();
}

document.addEventListener('DOMContentLoaded', init);
