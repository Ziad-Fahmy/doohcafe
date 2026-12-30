/* ==========================================================================
   Dooh Cafe (ضوح) — Interactive Spring-Animated Menu
   ========================================================================== */

class Spring {
  constructor(stiffness = 3.4, damping = 0.24, value = 0) {
    this.k = stiffness;
    this.d = damping;
    this.x = value;
    this.target = value;
    this.v = 0;
  }

  set(target, snap = false) {
    this.target = target;
    if (snap) {
      this.x = target;
      this.v = 0;
    }
  }

  step(dt) {
    const force = (this.target - this.x) * this.k * 160;
    this.v = (this.v + force * dt) * Math.pow(1 - this.d, dt * 60);
    this.x += this.v * dt;
    if (Math.abs(this.target - this.x) < 0.001 && Math.abs(this.v) < 0.001) {
      this.x = this.target;
      this.v = 0;
    }
    return this.x;
  }
}

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(hexA, hexB, t) {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const r = Math.round(lerp(r1, r2, t));
  const g = Math.round(lerp(g1, g2, t));
  const b = Math.round(lerp(b1, b2, t));
  return `rgb(${r}, ${g}, ${b})`;
}

// Canvas-based dynamic title fitter (matching the reference engine)
const measureCanvas = document.createElement('canvas');
const measureCtx = measureCanvas.getContext('2d');

function fitText(text, maxW, maxFs = 84, minFs = 34) {
  const words = text.trim().split(/\s+/);
  const lines = words.length >= 3 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [text];
  for (let fs = maxFs; fs >= minFs; fs -= 2) {
    measureCtx.font = `900 ${fs}px Cairo, sans-serif`;
    const widest = Math.max(...lines.map((l) => measureCtx.measureText(l).width));
    if (widest <= maxW) {
      return { fs, html: lines.join('<br/>') };
    }
  }
  return { fs: minFs, html: lines.join('<br/>') };
}

/* ---------------- Dooh Cafe Menu Data (Real Photography + SVG Fallback) ---------------- */
const S = window.DOOH_SVGS;

const PHOTOS = {
  cappuccino: 'https://images.unsplash.com/photo-1563311977-d285756282dc?auto=format&fit=crop&w=900&q=80',
  latte: 'https://images.unsplash.com/photo-1561522983-385a76fbb4cb?auto=format&fit=crop&w=900&q=80',
  flatWhite: 'https://images.unsplash.com/photo-1611077146923-6b4964949f3c?auto=format&fit=crop&w=900&q=80',
  mocha: 'https://images.unsplash.com/photo-1517640033243-dc06bb716df5?auto=format&fit=crop&w=900&q=80',
  cortado: 'https://images.unsplash.com/photo-1530798985-ca4c54a2f42a?auto=format&fit=crop&w=900&q=80',
  saudiCoffee: 'https://images.unsplash.com/photo-1530798985-ca4c54a2f42a?auto=format&fit=crop&w=900&q=80',
  icedMatcha: 'https://images.unsplash.com/photo-1787559806157-5153b1ef1070?auto=format&fit=crop&w=900&q=80',
  icedSpanish: 'https://images.unsplash.com/photo-1517640033243-dc06bb716df5?auto=format&fit=crop&w=900&q=80',
  icedCaramel: 'https://images.unsplash.com/photo-1561522983-385a76fbb4cb?auto=format&fit=crop&w=900&q=80',
  mojito: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
  passionTea: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
  icedAmericano: 'https://images.unsplash.com/photo-1530798985-ca4c54a2f42a?auto=format&fit=crop&w=900&q=80',
  redTea: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
  moroccanTea: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
  karak: 'https://images.unsplash.com/photo-1563311977-d285756282dc?auto=format&fit=crop&w=900&q=80',
  croissant: 'https://images.unsplash.com/photo-1686515266077-697b40c3b27f?auto=format&fit=crop&w=900&q=80',
  cookie: 'https://images.unsplash.com/photo-1787980309020-1f1c9f023cbc?auto=format&fit=crop&w=900&q=80',
  muffin: 'https://images.unsplash.com/photo-1582744702852-272407142248?auto=format&fit=crop&w=900&q=80',
  honeyCake: 'https://images.unsplash.com/photo-1768057044212-e162077adbbb?auto=format&fit=crop&w=900&q=80'
};

const CATEGORIES = [
  {
    id: 'hot',
    name: 'حار',
    countLabel: '6 مشروبات',
    paneColor: '#EEC381',
    baseWeight: 1.28,
    items: [
      {
        id: 'cappuccino',
        name: 'كابتشينو',
        desc: 'إسبريسو محمّص بعناية مع حليب مبخّر ورغوة مخملية غنية',
        cal: '140',
        caff: '75 ملغ كافيين',
        price: 75,
        bg: '#F3DFC1',
        img: PHOTOS.cappuccino,
        fallback: S.cappuccino
      },
      {
        id: 'latte',
        name: 'لاتيه كلاسيك',
        desc: 'جرعة إسبريسو متوازنة ممزوجة بحليب كريمي دافئ',
        cal: '165',
        caff: '75 ملغ كافيين',
        price: 75,
        bg: '#EDE1D2',
        img: PHOTOS.latte,
        fallback: S.latte
      },
      {
        id: 'flat-white',
        name: 'فلات وايت',
        desc: 'دبل شوت إسبريسو مركز مع طبقة رقيقة من الميكروفوم',
        cal: '120',
        caff: '130 ملغ كافيين',
        price: 70,
        bg: '#E8D5C8',
        img: PHOTOS.flatWhite,
        fallback: S.flatWhite
      },
      {
        id: 'mocha',
        name: 'موكا ساخنة',
        desc: 'إسبريسو غني مع شوكولاتة داكنة فاخرة وحليب مبخّر',
        cal: '240',
        caff: '80 ملغ كافيين',
        price: 85,
        bg: '#E4CFC7',
        img: PHOTOS.mocha,
        fallback: S.mocha
      },
      {
        id: 'cortado',
        name: 'كورتادو',
        desc: 'توازن مثالي بين جرعة الإسبريسو والحليب الدافئ بكمية متساوية',
        cal: '95',
        caff: '120 ملغ كافيين',
        price: 65,
        bg: '#EFE0CE',
        img: PHOTOS.cortado,
        fallback: S.cortado
      },
      {
        id: 'saudi-coffee',
        name: 'قهوة سعودية',
        desc: 'قهوة عربية أصيلة محمّصة بالهيل والزعفران الفاخر',
        cal: '15',
        caff: '60 ملغ كافيين',
        price: 55,
        bg: '#F4E2B8',
        img: PHOTOS.saudiCoffee,
        fallback: S.saudiCoffee
      }
    ]
  },
  {
    id: 'iced',
    name: 'بارد',
    countLabel: '6 مشروبات',
    paneColor: '#E8C5BE',
    baseWeight: 1.25,
    items: [
      {
        id: 'iced-matcha-strawberry',
        name: 'ايس ماتشا فراولة',
        desc: 'مزيج فريد من الماتشا اليابانية الفاخرة والحليب وهريس الفراولة المنعشة',
        cal: '226',
        caff: '70 ملغ كافيين',
        price: 120,
        bg: '#F2D5D0',
        img: PHOTOS.icedMatcha,
        fallback: S.icedMatchaStrawberry,
        layers: ['ماتشا يابانية مثلجة', 'حليب بارد', 'هريس فراولة']
      },
      {
        id: 'iced-spanish-latte',
        name: 'سبانيش لاتيه بارد',
        desc: 'مشروب مثلج من قهوة الإسبريسو الباردة ممزوج بالحليب العادي والحليب المحلى',
        cal: '247',
        caff: '107.5 ملغ كافيين',
        price: 110,
        bg: '#EED6B5',
        img: PHOTOS.icedSpanish,
        fallback: S.icedSpanishLatte,
        layers: ['إسبريسو بارد', 'حليب', 'حليب محلى']
      },
      {
        id: 'iced-caramel',
        name: 'ايس كراميل ماكياتو',
        desc: 'طبقات الحليب البارد والإسبريسو مع صوص الكراميل المملح',
        cal: '235',
        caff: '95 ملغ كافيين',
        price: 110,
        bg: '#F1DEC4',
        img: PHOTOS.icedCaramel,
        fallback: S.icedCaramelMacchiato,
        layers: ['إسبريسو وفوم', 'حليب مثلج', 'صوص كراميل']
      },
      {
        id: 'mojito',
        name: 'موهيتو ليمون نعناع',
        desc: 'مشروب مثلج ممزوج بعصير الليمون الطازج وأوراق النعناع المنعشة',
        cal: '169',
        caff: 'بدون كافيين',
        price: 80,
        bg: '#DCE8D6',
        img: PHOTOS.mojito,
        fallback: S.mojito
      },
      {
        id: 'passion-tea',
        name: 'ايس تي باشن فروت',
        desc: 'مشروب شاي بارد بنكهة فاكهة الباشن الاستوائية المنعشة',
        cal: '145',
        caff: '35 ملغ كافيين',
        price: 85,
        bg: '#F5DFB0',
        img: PHOTOS.passionTea,
        fallback: S.passionTea
      },
      {
        id: 'iced-americano',
        name: 'ايس أمريكانو',
        desc: 'دبل شوت إسبريسو فوق مكعبات الثلج والماء المفلتر البارد',
        cal: '15',
        caff: '150 ملغ كافيين',
        price: 60,
        bg: '#E2E2E1',
        img: PHOTOS.icedAmericano,
        fallback: S.icedAmericano
      }
    ]
  },
  {
    id: 'tea',
    name: 'شاي',
    countLabel: '3 أنواع',
    paneColor: '#D9B2A9',
    baseWeight: 1.0,
    items: [
      {
        id: 'red-tea',
        name: 'شاي أحمر',
        desc: 'أوراق الشاي الأسود المختارة مخمرة على الطريقة الكلاسيكية',
        cal: '5',
        caff: '45 ملغ كافيين',
        price: 35,
        bg: '#EAD0CA',
        img: PHOTOS.redTea,
        fallback: S.redTea
      },
      {
        id: 'moroccan-tea',
        name: 'شاي مغربي',
        desc: 'شاي أخضر بالنعناع الطازج محضّر بمذاق متوازن ومنعش',
        cal: '45',
        caff: '30 ملغ كافيين',
        price: 55,
        bg: '#E4E6D8',
        img: PHOTOS.moroccanTea,
        fallback: S.moroccanTea
      },
      {
        id: 'karak',
        name: 'شاي كرك',
        desc: 'شاي أسود مطبوخ بالحليب المبخر والهيل والزعفران الدافئ',
        cal: '185',
        caff: '50 ملغ كافيين',
        price: 60,
        bg: '#EED8BF',
        img: PHOTOS.karak,
        fallback: S.karak
      }
    ]
  },
  {
    id: 'bakery',
    name: 'مخبوزات',
    countLabel: '4 أصناف',
    paneColor: '#E2E2E1',
    baseWeight: 1.15,
    items: [
      {
        id: 'croissant',
        name: 'كرواسون سادة',
        desc: 'كرواسون فرنسي مورّق مخبوز يومياً بالزبدة الفاخرة',
        cal: '254',
        caff: '',
        price: 60,
        bg: '#F2DEC0',
        img: PHOTOS.croissant,
        fallback: S.croissant
      },
      {
        id: 'cookie',
        name: 'كلاسيك كوكيز',
        desc: 'كوكيز لذيذة بقوام طري من الداخل ومقرمش مع قطع الشوكولاتة الداكنة',
        cal: '410',
        caff: '',
        price: 65,
        bg: '#EAD9C8',
        img: PHOTOS.cookie,
        fallback: S.cookie
      },
      {
        id: 'muffin',
        name: 'مافن التوت',
        desc: 'مافن طري مخبوز بحبات التوت الأحمر العصاري',
        cal: '330',
        caff: '',
        price: 70,
        bg: '#EED3D0',
        img: PHOTOS.muffin,
        fallback: S.muffin
      },
      {
        id: 'honey-cake',
        name: 'كيكة العسل',
        desc: 'طبقات بسكويت العسل المحمّص مع كريمة الفانيليا الخفيفة',
        cal: '380',
        caff: '',
        price: 120,
        bg: '#F3DFBE',
        img: PHOTOS.honeyCake,
        fallback: S.honeyCake
      }
    ]
  }
];

const ALL_ITEMS = CATEGORIES.flatMap((c, catIdx) =>
  c.items.map((item, itemIdx) => ({ ...item, catIdx, itemIdx, catName: c.name }))
);

/* ---------------- State & Springs ---------------- */
const state = {
  view: 'home', // 'home' | 'detail'
  catIdx: 0,
  itemIdx: 0,
  hoverPane: -1,
  exploded: false,
  searchOpen: false,
  gridOpen: false,
  orderOpen: false,
  cart: new Map() // id -> { item, qty }
};

const springs = {
  open: new Spring(3.6, 0.26, 0), // 0 = home, 1 = detail
  scroll: new Spring(3.2, 0.25, 0), // continuous item index
  explode: new Spring(3.4, 0.24, 0), // 0 = assembled, 1 = exploded
  panes: CATEGORIES.map((c) => new Spring(3.8, 0.26, c.baseWeight)),
  hoverLift: CATEGORIES.map(() => new Spring(4.0, 0.26, 0))
};

/* ---------------- DOM References ---------------- */
const $ = (id) => document.getElementById(id);
const homeView = $('home-view');
const homeTitle = $('home-title');
const panesEl = $('panes');
const detailView = $('detail-view');
const catNav = $('cat-nav');
const railEl = $('rail');
const stageEl = $('stage');
const infoEl = $('info');
const itemTitleEl = $('item-title');
const itemDescEl = $('item-desc');
const itemMetaEl = $('item-meta');
const addBtn = $('add-btn');
const insideBtn = $('inside-btn');
const brandBtn = $('brand-btn');
const searchBtn = $('search-btn');
const searchView = $('search-view');
const searchInput = $('search-input');
const searchResults = $('search-results');
const searchClose = $('search-close');
const gridBtn = $('grid-btn');
const gridView = $('grid-view');
const gridCards = $('grid-cards');
const gridClose = $('grid-close');
const orderBtn = $('order-btn');
const orderCountEl = $('order-count');
const orderView = $('order-view');
const orderListEl = $('order-list');
const orderTotalEl = $('order-total');
const orderShowcaseEl = $('order-showcase');
const orderConfirmBtn = $('order-confirm');
const orderBackBtn = $('order-back');
const toastEl = $('toast');

let paneEls = [];
let stageEls = [];
let explodeWrap = null;
let toastTimer = null;

/* ---------------- Build Initial DOM ---------------- */
function buildHomePanes() {
  panesEl.innerHTML = '';
  paneEls = CATEGORIES.map((cat, idx) => {
    const pane = document.createElement('div');
    pane.className = 'pane';
    pane.style.background = cat.paneColor;

    const head = document.createElement('div');
    head.className = 'pane-head';
    head.innerHTML = `<div class="pane-title">${cat.name}</div><div class="pane-sub">${cat.countLabel}</div>`;
    pane.appendChild(head);

    const cupsWrap = document.createElement('div');
    cupsWrap.className = 'pane-cups';
    const previewItems = cat.items.slice(0, 3);
    const cupImgs = previewItems.map((it) => {
      const img = document.createElement('img');
      img.className = 'pane-cup';
      img.src = it.img;
      img.alt = it.name;
      cupsWrap.appendChild(img);
      return img;
    });
    pane.appendChild(cupsWrap);

    pane.addEventListener('mouseenter', () => {
      state.hoverPane = idx;
      CATEGORIES.forEach((c, i) => {
        springs.panes[i].set(i === idx ? c.baseWeight * 1.48 : c.baseWeight * 0.86);
        springs.hoverLift[i].set(i === idx ? 1 : 0);
      });
    });

    pane.addEventListener('mouseleave', () => {
      if (state.hoverPane === idx) state.hoverPane = -1;
      CATEGORIES.forEach((c, i) => {
        springs.panes[i].set(c.baseWeight);
        springs.hoverLift[i].set(0);
      });
    });

    pane.addEventListener('click', () => openCategory(idx, 0));

    panesEl.appendChild(pane);
    return { el: pane, head, cups: cupImgs };
  });
}

function buildCatNav() {
  catNav.innerHTML = '';
  CATEGORIES.forEach((c, idx) => {
    const btn = document.createElement('button');
    btn.textContent = c.name;
    btn.addEventListener('click', () => openCategory(idx, 0));
    catNav.appendChild(btn);
  });
}

function buildDetailCategory() {
  const cat = CATEGORIES[state.catIdx];

  // Update active nav tab
  Array.from(catNav.children).forEach((b, i) => {
    b.classList.toggle('active', i === state.catIdx);
  });

  // Build thumbnail rail
  railEl.innerHTML = '';
  cat.items.forEach((it, idx) => {
    const dot = document.createElement('button');
    dot.className = 'rail-dot';
    dot.title = it.name;
    dot.innerHTML = `<img src="${it.img}" alt="${it.name}" />`;
    dot.addEventListener('click', () => selectItem(idx));
    railEl.appendChild(dot);
  });

  // Build stage items
  stageEl.innerHTML = '';
  stageEls = cat.items.map((it) => {
    const wrap = document.createElement('div');
    wrap.className = 'stage-item';
    wrap.innerHTML = `<img src="${it.img}" alt="${it.name}" />`;
    stageEl.appendChild(wrap);
    return wrap;
  });

  explodeWrap = document.createElement('div');
  explodeWrap.className = 'explode-wrap';
  stageEl.appendChild(explodeWrap);

  updateDetailInfo();
}

function updateDetailInfo() {
  const cat = CATEGORIES[state.catIdx];
  const item = cat.items[state.itemIdx];

  const maxW = Math.min(460, window.innerWidth * 0.42);
  const { fs, html } = fitText(item.name, maxW, 82, 34);
  itemTitleEl.style.fontSize = `${fs}px`;
  itemTitleEl.innerHTML = html;
  itemDescEl.textContent = item.desc;

  const metaParts = [
    `<span class="meta-pill"><span class="meta-num">${item.price}</span> ج.م</span>`,
    `<span class="meta-pill"><span class="meta-num">${item.cal}</span> سعرة</span>`
  ];
  if (item.caff) {
    metaParts.push(`<span class="meta-pill">${item.caff}</span>`);
  }
  itemMetaEl.innerHTML = metaParts.join('');

  // Show/hide "وش داخله؟"
  if (item.layers && item.layers.length === 3) {
    insideBtn.classList.remove('hidden');
    insideBtn.textContent = state.exploded ? 'رجّع الكوب' : 'وش داخله؟';
    buildExplodeLayers(item);
  } else {
    insideBtn.classList.add('hidden');
    state.exploded = false;
    springs.explode.set(0, true);
    if (explodeWrap) explodeWrap.innerHTML = '';
  }

  // Update active rail dot
  Array.from(railEl.children).forEach((d, i) => {
    d.classList.toggle('active', i === state.itemIdx);
  });
}

function buildExplodeLayers(item) {
  if (!explodeWrap) return;
  explodeWrap.innerHTML = `
    <div class="explode-slice slice-top"><img src="${item.img}" alt="" /></div>
    <div class="explode-slice slice-mid"><img src="${item.img}" alt="" /></div>
    <div class="explode-slice slice-bot"><img src="${item.img}" alt="" /></div>
    <div class="explode-label pos-top"><span class="explode-line"></span><span class="explode-text">${item.layers[0]}</span></div>
    <div class="explode-label pos-mid"><span class="explode-line"></span><span class="explode-text">${item.layers[1]}</span></div>
    <div class="explode-label pos-bot"><span class="explode-line"></span><span class="explode-text">${item.layers[2]}</span></div>
  `;
}

/* ---------------- Navigation Actions ---------------- */
function openCategory(catIdx, itemIdx = 0) {
  closeOverlays();
  const changedCat = state.catIdx !== catIdx || state.view !== 'detail';
  state.catIdx = catIdx;
  state.itemIdx = itemIdx;
  state.view = 'detail';
  state.exploded = false;
  springs.explode.set(0, true);
  springs.open.set(1);
  springs.scroll.set(itemIdx, changedCat);

  detailView.classList.add('active');
  catNav.classList.add('visible');
  syncThemeMode();
  buildDetailCategory();
}

function goHome() {
  closeOverlays();
  state.view = 'home';
  state.exploded = false;
  springs.explode.set(0);
  springs.open.set(0);
  catNav.classList.remove('visible');
  syncThemeMode();
}

function selectItem(idx) {
  const cat = CATEGORIES[state.catIdx];
  const clamped = clamp(idx, 0, cat.items.length - 1);
  if (state.exploded) {
    state.exploded = false;
    springs.explode.set(0);
  }
  state.itemIdx = clamped;
  springs.scroll.set(clamped);
  updateDetailInfo();
}

function toggleExplode() {
  const item = CATEGORIES[state.catIdx].items[state.itemIdx];
  if (!item.layers) return;
  state.exploded = !state.exploded;
  springs.explode.set(state.exploded ? 1 : 0);
  insideBtn.textContent = state.exploded ? 'رجّع الكوب' : 'وش داخله؟';
  const labels = explodeWrap.querySelectorAll('.explode-label');
  labels.forEach((l) => l.classList.toggle('visible', state.exploded));
}

function closeOverlays() {
  state.searchOpen = false;
  state.gridOpen = false;
  state.orderOpen = false;
  searchView.classList.remove('open');
  gridView.classList.remove('open');
  orderView.classList.remove('open');
  syncThemeMode();
}

function syncThemeMode() {
  const isDark = (state.view === 'home' && !state.searchOpen && !state.gridOpen) || state.orderOpen;
  document.body.classList.toggle('theme-dark', isDark);
}

/* ---------------- Cart / Order Logic ---------------- */
function addToCart(item) {
  const existing = state.cart.get(item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.set(item.id, { item, qty: 1 });
  }
  updateCartUI();
  showToast(`تمت إضافة ${item.name} إلى طلبك`);
}

function changeCartQty(id, delta) {
  const entry = state.cart.get(id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) state.cart.delete(id);
  updateCartUI();
  renderOrderView();
}

function updateCartUI() {
  let totalQty = 0;
  state.cart.forEach((e) => (totalQty += e.qty));
  orderCountEl.textContent = totalQty;
  orderBtn.classList.toggle('has-items', totalQty > 0);
}

function renderOrderView() {
  orderListEl.innerHTML = '';
  orderShowcaseEl.innerHTML = '';
  let totalPrice = 0;

  if (state.cart.size === 0) {
    orderListEl.innerHTML = `<div style="color: rgba(251,250,248,0.75); font-size: 20px; font-weight: 700;">سلتك فارغة حالياً — اختر مشروبك المفضل!</div>`;
    orderTotalEl.textContent = '0 ج.م';
    return;
  }

  state.cart.forEach(({ item, qty }) => {
    totalPrice += item.price * qty;
    const row = document.createElement('div');
    row.className = 'order-row';
    row.innerHTML = `
      <span class="order-row-name">${item.name} <small style="opacity:0.7;font-size:14px;">(${item.price} ج.م)</small></span>
      <div class="order-row-right">
        <button class="qty-btn" data-act="dec" aria-label="إنقاص">−</button>
        <span class="order-row-qty">${qty}</span>
        <button class="qty-btn" data-act="inc" aria-label="زيادة">+</button>
      </div>
    `;
    row.querySelector('[data-act="dec"]').addEventListener('click', () => changeCartQty(item.id, -1));
    row.querySelector('[data-act="inc"]').addEventListener('click', () => changeCartQty(item.id, 1));
    orderListEl.appendChild(row);

    const img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;
    orderShowcaseEl.appendChild(img);
  });

  orderTotalEl.textContent = `${totalPrice} ج.م`;
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* ---------------- Search & Grid ---------------- */
function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const matches = q
    ? ALL_ITEMS.filter((it) => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.catName.includes(q))
    : ALL_ITEMS.slice(0, 6);

  searchResults.innerHTML = '';
  if (matches.length === 0) {
    searchResults.innerHTML = `<div class="search-empty">لا توجد نتائج مطابقة لـ "${query}"</div>`;
    return;
  }

  matches.forEach((it) => {
    const card = document.createElement('div');
    card.className = 'search-card';
    card.style.background = it.bg;
    card.innerHTML = `
      <div>
        <div class="search-card-title">${it.name}</div>
        <div class="search-card-sub">${it.catName} · ${it.price} ج.م</div>
      </div>
      <img src="${it.img}" alt="${it.name}" />
    `;
    card.addEventListener('click', () => openCategory(it.catIdx, it.itemIdx));
    searchResults.appendChild(card);
  });
}

function buildGridView() {
  gridCards.innerHTML = '';
  ALL_ITEMS.forEach((it) => {
    const card = document.createElement('div');
    card.className = 'gcard';
    card.style.background = it.bg;
    card.innerHTML = `
      <img src="${it.img}" alt="${it.name}" />
      <div class="gcard-name">${it.name}</div>
      <div class="gcard-price">${it.price} ج.م</div>
      <button class="gcard-add" aria-label="إضافة ${it.name}">+</button>
    `;
    card.querySelector('.gcard-add').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(it);
    });
    card.addEventListener('click', () => openCategory(it.catIdx, it.itemIdx));
    gridCards.appendChild(card);
  });
}

/* ---------------- Render Loop (Spring Physics) ---------------- */
function drawHome(openVal) {
  if (openVal >= 0.995) {
    homeView.style.visibility = 'hidden';
    return;
  }
  homeView.style.visibility = 'visible';

  const W = window.innerWidth;
  const H = window.innerHeight;
  const padX = clamp(W * 0.025, 16, 40);
  const gap = clamp(W * 0.012, 10, 18);
  const innerW = W - padX * 2 - gap * (CATEGORIES.length - 1);
  const weights = springs.panes.map((s) => s.x);
  const totalW = weights.reduce((a, b) => a + b, 0);

  // Move headline up and fade out as we open a category
  const t = clamp(openVal * 1.15, 0, 1);
  homeTitle.style.transform = `translateY(${-t * 50}px)`;
  homeTitle.style.opacity = `${1 - t}`;

  // Distribute panes from right to left (RTL)
  let rightCursor = padX;
  const baseTop = clamp(H * 0.28, 175, 240);
  const baseH = H - baseTop;

  paneEls.forEach((p, idx) => {
    const w = (innerW * weights[idx]) / totalW;
    const isSelected = idx === state.catIdx;
    const expandT = openVal;
    const lift = springs.hoverLift[idx].x;

    // Selected pane expands to fill screen; others slide/fade away
    const targetX = isSelected ? 0 : rightCursor;
    const x = isSelected ? lerp(rightCursor, 0, expandT) : rightCursor;
    const paneW = isSelected ? lerp(w, W, expandT) : w;
    const paneH = isSelected ? lerp(baseH + lift * 16, H, expandT) : baseH + lift * 16;
    const radius = isSelected ? lerp(28, 0, expandT) : 28;
    const yShift = isSelected ? 0 : expandT * 140;

    p.el.style.right = `${x}px`;
    p.el.style.width = `${paneW}px`;
    p.el.style.height = `${paneH}px`;
    p.el.style.borderRadius = `${radius}px ${radius}px 0 0`;
    p.el.style.transform = `translateY(${yShift}px)`;
    p.el.style.opacity = isSelected ? '1' : `${clamp(1 - expandT * 1.6, 0, 1)}`;
    p.el.style.zIndex = isSelected && expandT > 0.01 ? '5' : '3';

    p.head.style.opacity = isSelected ? `${clamp(1 - expandT * 2.2, 0, 1)}` : '1';

    // Fan out drink images inside the pane
    const cups = p.cups;
    const nCups = cups.length;
    cups.forEach((cup, j) => {
      const mid = (nCups - 1) / 2;
      const offset = j - mid;
      const cupH = clamp(paneH * 0.56, 150, 320);
      const spread = (42 + lift * 38) * (1 - expandT);
      const rot = offset * (6 + lift * 5) * (1 - expandT);
      const tx = (paneW - cupH * 0.78) / 2 + offset * spread;
      const ty = (1 - Math.abs(offset) * 0.12) * 0 + Math.abs(offset) * 18 - lift * 14;
      const cupOpacity = j === 0 ? 1 : clamp(0.65 + lift * 0.35 - expandT * 1.4, 0, 1);

      cup.style.width = `${cupH * 0.78}px`;
      cup.style.height = `${cupH}px`;
      cup.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${1 + lift * 0.05})`;
      cup.style.opacity = isSelected && j === 0 ? `${1 - expandT}` : `${cupOpacity}`;
      cup.style.zIndex = j === 0 ? '3' : `${2 - j}`;
    });

    rightCursor += w + gap;
  });
}

function drawDetail(openVal) {
  if (openVal <= 0.01) {
    detailView.classList.remove('active');
    return;
  }
  detailView.classList.add('active');

  const cat = CATEGORIES[state.catIdx];
  const s = springs.scroll.x;
  const idx0 = clamp(Math.floor(s), 0, cat.items.length - 1);
  const idx1 = clamp(idx0 + 1, 0, cat.items.length - 1);
  const frac = s - idx0;

  // Smoothly interpolate background color between adjacent items
  const bg = lerpColor(cat.items[idx0].bg, cat.items[idx1].bg, frac);
  detailView.style.background = bg;
  detailView.style.opacity = `${clamp(openVal * 1.2, 0, 1)}`;

  const H = window.innerHeight;
  const explodeT = springs.explode.x;

  // Position vertical scroll-snap items on stage
  stageEls.forEach((el, i) => {
    const d = i - s;
    const absD = Math.abs(d);
    if (absD > 1.6) {
      el.style.visibility = 'hidden';
      return;
    }
    el.style.visibility = 'visible';
    const y = d * (H * 0.72);
    const scale = clamp(1 - absD * 0.16, 0.7, 1) * lerp(0.86, 1, openVal);
    const isCurrent = i === state.itemIdx;
    const baseOpacity = clamp(1 - absD * 0.85, 0, 1);
    el.style.opacity = isCurrent && explodeT > 0.05 ? `${baseOpacity * (1 - explodeT)}` : `${baseOpacity}`;
    el.style.transform = `translateY(${y}px) scale(${scale})`;
  });

  // Exploded slices animation ("وش داخله؟")
  if (explodeWrap) {
    const slices = explodeWrap.querySelectorAll('.explode-slice');
    if (slices.length === 3) {
      explodeWrap.style.opacity = `${clamp(explodeT * 3, 0, 1)}`;
      slices[0].style.transform = `translateY(${-explodeT * 105}px)`;
      slices[1].style.transform = `translateY(0px)`;
      slices[2].style.transform = `translateY(${explodeT * 105}px)`;
    }
  }

  // Subtle info panel slide-in
  const infoSlide = (1 - openVal) * 28;
  infoEl.style.transform = `translateY(${infoSlide}px)`;
  infoEl.style.opacity = `${clamp(openVal * 1.3 - 0.15, 0, 1)}`;
}

let lastTime = performance.now();
function tick(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  springs.open.step(dt);
  springs.scroll.step(dt);
  springs.explode.step(dt);
  springs.panes.forEach((s) => s.step(dt));
  springs.hoverLift.forEach((s) => s.step(dt));

  drawHome(springs.open.x);
  drawDetail(springs.open.x);

  requestAnimationFrame(tick);
}

/* ---------------- Event Listeners ---------------- */
brandBtn.addEventListener('click', goHome);

addBtn.addEventListener('click', () => {
  const item = CATEGORIES[state.catIdx].items[state.itemIdx];
  addToCart(item);
  addBtn.classList.add('added');
  addBtn.textContent = 'تمت الإضافة ✓';
  setTimeout(() => {
    addBtn.classList.remove('added');
    addBtn.textContent = 'أضفه لطلبي';
  }, 900);
});

insideBtn.addEventListener('click', toggleExplode);

// Wheel navigation in detail view
let wheelLock = false;
detailView.addEventListener(
  'wheel',
  (e) => {
    if (state.view !== 'detail' || state.searchOpen || state.gridOpen || state.orderOpen) return;
    e.preventDefault();
    if (wheelLock || Math.abs(e.deltaY) < 12) return;
    wheelLock = true;
    setTimeout(() => (wheelLock = false), 120);
    selectItem(state.itemIdx + (e.deltaY > 0 ? 1 : -1));
  },
  { passive: false }
);

// Touch swipe navigation in detail view
let touchStartY = 0;
detailView.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
});
detailView.addEventListener('touchend', (e) => {
  const dy = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(dy) > 42) {
    selectItem(state.itemIdx + (dy > 0 ? 1 : -1));
  }
});

// Keyboard navigation
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.searchOpen || state.gridOpen || state.orderOpen) {
      closeOverlays();
    } else if (state.view === 'detail') {
      goHome();
    }
    return;
  }
  if (state.view === 'detail' && !state.searchOpen && !state.gridOpen && !state.orderOpen) {
    if (e.key === 'ArrowDown') selectItem(state.itemIdx + 1);
    if (e.key === 'ArrowUp') selectItem(state.itemIdx - 1);
  }
});

// Search controls
searchBtn.addEventListener('click', () => {
  closeOverlays();
  state.searchOpen = true;
  searchView.classList.add('open');
  syncThemeMode();
  renderSearchResults(searchInput.value);
  setTimeout(() => searchInput.focus(), 120);
});
searchClose.addEventListener('click', closeOverlays);
searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

// Grid controls
gridBtn.addEventListener('click', () => {
  closeOverlays();
  state.gridOpen = true;
  gridView.classList.add('open');
  syncThemeMode();
});
gridClose.addEventListener('click', closeOverlays);

// Order controls
orderBtn.addEventListener('click', () => {
  closeOverlays();
  state.orderOpen = true;
  renderOrderView();
  orderView.classList.add('open');
  syncThemeMode();
});
orderBackBtn.addEventListener('click', closeOverlays);
orderConfirmBtn.addEventListener('click', () => {
  if (state.cart.size === 0) return;
  showToast('تم إرسال طلبك بنجاح! شكراً لاختيارك ضوح ☕');
  state.cart.clear();
  updateCartUI();
  setTimeout(() => {
    closeOverlays();
    goHome();
  }, 1100);
});

window.addEventListener('resize', () => {
  if (state.view === 'detail') updateDetailInfo();
});

/* ---------------- Init ---------------- */
buildHomePanes();
buildCatNav();
buildGridView();
syncThemeMode();
requestAnimationFrame(tick);
