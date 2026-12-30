import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/* ---------------- Data ---------------- */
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
  honeyCake: 'https://images.unsplash.com/photo-1768057044212-e162077adbbb?auto=format&fit=crop&w=900&q=80',
}

const CATEGORIES = [
  {
    id: 'hot', name: 'حار', countLabel: '6 مشروبات', paneColor: '#EEC381', baseWeight: 1.28,
    items: [
      { id: 'cappuccino', name: 'كابتشينو', desc: 'إسبريسو محمّص بعناية مع حليب مبخّر ورغوة مخملية غنية', cal: '140', caff: '75 ملغ كافيين', price: 75, bg: '#F3DFC1', img: PHOTOS.cappuccino },
      { id: 'latte', name: 'لاتيه كلاسيك', desc: 'جرعة إسبريسو متوازنة ممزوجة بحليب كريمي دافئ', cal: '165', caff: '75 ملغ كافيين', price: 75, bg: '#EDE1D2', img: PHOTOS.latte },
      { id: 'flat-white', name: 'فلات وايت', desc: 'دبل شوت إسبريسو مركز مع طبقة رقيقة من الميكروفوم', cal: '120', caff: '130 ملغ كافيين', price: 70, bg: '#E8D5C8', img: PHOTOS.flatWhite },
      { id: 'mocha', name: 'موكا ساخنة', desc: 'إسبريسو غني مع شوكولاتة داكنة فاخرة وحليب مبخّر', cal: '240', caff: '80 ملغ كافيين', price: 85, bg: '#E4CFC7', img: PHOTOS.mocha },
      { id: 'cortado', name: 'كورتادو', desc: 'توازن مثالي بين جرعة الإسبريسو والحليب الدافئ بكمية متساوية', cal: '95', caff: '120 ملغ كافيين', price: 65, bg: '#EFE0CE', img: PHOTOS.cortado },
      { id: 'saudi-coffee', name: 'قهوة سعودية', desc: 'قهوة عربية أصيلة محمّصة بالهيل والزعفران الفاخر', cal: '15', caff: '60 ملغ كافيين', price: 55, bg: '#F4E2B8', img: PHOTOS.saudiCoffee },
    ],
  },
  {
    id: 'iced', name: 'بارد', countLabel: '6 مشروبات', paneColor: '#E8C5BE', baseWeight: 1.25,
    items: [
      { id: 'iced-matcha-strawberry', name: 'ايس ماتشا فراولة', desc: 'مزيج فريد من الماتشا اليابانية الفاخرة والحليب وهريس الفراولة المنعشة', cal: '226', caff: '70 ملغ كافيين', price: 120, bg: '#F2D5D0', img: PHOTOS.icedMatcha, layers: ['ماتشا يابانية مثلجة', 'حليب بارد', 'هريس فراولة'] },
      { id: 'iced-spanish-latte', name: 'سبانيش لاتيه بارد', desc: 'مشروب مثلج من قهوة الإسبريسو الباردة ممزوج بالحليب العادي والحليب المحلى', cal: '247', caff: '107.5 ملغ كافيين', price: 110, bg: '#EED6B5', img: PHOTOS.icedSpanish, layers: ['إسبريسو بارد', 'حليب', 'حليب محلى'] },
      { id: 'iced-caramel', name: 'ايس كراميل ماكياتو', desc: 'طبقات الحليب البارد والإسبريسو مع صوص الكراميل المملح', cal: '235', caff: '95 ملغ كافيين', price: 110, bg: '#F1DEC4', img: PHOTOS.icedCaramel, layers: ['إسبريسو وفوم', 'حليب مثلج', 'صوص كراميل'] },
      { id: 'mojito', name: 'موهيتو ليمون نعناع', desc: 'مشروب مثلج ممزوج بعصير الليمون الطازج وأوراق النعناع المنعشة', cal: '169', caff: 'بدون كافيين', price: 80, bg: '#DCE8D6', img: PHOTOS.mojito },
      { id: 'passion-tea', name: 'ايس تي باشن فروت', desc: 'مشروب شاي بارد بنكهة فاكهة الباشن الاستوائية المنعشة', cal: '145', caff: '35 ملغ كافيين', price: 85, bg: '#F5DFB0', img: PHOTOS.passionTea },
      { id: 'iced-americano', name: 'ايس أمريكانو', desc: 'دبل شوت إسبريسو فوق مكعبات الثلج والماء المفلتر البارد', cal: '15', caff: '150 ملغ كافيين', price: 60, bg: '#E2E2E1', img: PHOTOS.icedAmericano },
    ],
  },
  {
    id: 'tea', name: 'شاي', countLabel: '3 أنواع', paneColor: '#D9B2A9', baseWeight: 1.0,
    items: [
      { id: 'red-tea', name: 'شاي أحمر', desc: 'أوراق الشاي الأسود المختارة مخمرة على الطريقة الكلاسيكية', cal: '5', caff: '45 ملغ كافيين', price: 35, bg: '#EAD0CA', img: PHOTOS.redTea },
      { id: 'moroccan-tea', name: 'شاي مغربي', desc: 'شاي أخضر بالنعناع الطازج محضّر بمذاق متوازن ومنعش', cal: '45', caff: '30 ملغ كافيين', price: 55, bg: '#E4E6D8', img: PHOTOS.moroccanTea },
      { id: 'karak', name: 'شاي كرك', desc: 'شاي أسود مطبوخ بالحليب المبخر والهيل والزعفران الدافئ', cal: '185', caff: '50 ملغ كافيين', price: 60, bg: '#EED8BF', img: PHOTOS.karak },
    ],
  },
  {
    id: 'bakery', name: 'مخبوزات', countLabel: '4 أصناف', paneColor: '#E2E2E1', baseWeight: 1.15,
    items: [
      { id: 'croissant', name: 'كرواسون سادة', desc: 'كرواسون فرنسي مورّق مخبوز يومياً بالزبدة الفاخرة', cal: '254', caff: '', price: 60, bg: '#F2DEC0', img: PHOTOS.croissant },
      { id: 'cookie', name: 'كلاسيك كوكيز', desc: 'كوكيز لذيذة بقوام طري من الداخل ومقرمش مع قطع الشوكولاتة الداكنة', cal: '410', caff: '', price: 65, bg: '#EAD9C8', img: PHOTOS.cookie },
      { id: 'muffin', name: 'مافن التوت', desc: 'مافن طري مخبوز بحبات التوت الأحمر العصاري', cal: '330', caff: '', price: 70, bg: '#EED3D0', img: PHOTOS.muffin },
      { id: 'honey-cake', name: 'كيكة العسل', desc: 'طبقات بسكويت العسل المحمّص مع كريمة الفانيليا الخفيفة', cal: '380', caff: '', price: 120, bg: '#F3DFBE', img: PHOTOS.honeyCake },
    ],
  },
]
const ALL_ITEMS = CATEGORIES.flatMap((c, catIdx) => c.items.map((item, itemIdx) => ({ ...item, catIdx, itemIdx, catName: c.name })))

/* ---------------- Spring + helpers (ported from original) ---------------- */
class Spring {
  constructor(stiffness = 3.4, damping = 0.24, value = 0) {
    this.k = stiffness; this.d = damping; this.x = value; this.target = value; this.v = 0
  }
  set(target, snap = false) { this.target = target; if (snap) { this.x = target; this.v = 0 } }
  step(dt) {
    const force = (this.target - this.x) * this.k * 160
    this.v = (this.v + force * dt) * Math.pow(1 - this.d, dt * 60)
    this.x += this.v * dt
    if (Math.abs(this.target - this.x) < 0.001 && Math.abs(this.v) < 0.001) { this.x = this.target; this.v = 0 }
    return this.x
  }
}
const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const lerp = (a, b, t) => a + (b - a) * t
function hexToRgb(hex) { const n = parseInt(hex.replace('#', ''), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
function lerpColor(hexA, hexB, t) {
  const [r1,g1,b1] = hexToRgb(hexA); const [r2,g2,b2] = hexToRgb(hexB)
  return `rgb(${Math.round(lerp(r1,r2,t))}, ${Math.round(lerp(g1,g2,t))}, ${Math.round(lerp(b1,b2,t))})`
}
export default function App() {
  const navigate = useNavigate()
  const location = useLocation()

  // route-driven view
  const routeCatId = location.pathname.startsWith('/category/') ? location.pathname.split('/')[2] : null
  const routeCatIdx = CATEGORIES.findIndex((c) => c.id === routeCatId)
  const view = routeCatIdx >= 0 ? 'detail' : 'home'
  const params = new URLSearchParams(location.search)
  const routeItemIdx = Math.max(0, parseInt(params.get('item') || '0', 10) || 0)
  const [catIdx, setCatIdx] = useState(routeCatIdx >= 0 ? routeCatIdx : 0)
  const [itemIdx, setItemIdx] = useState(routeItemIdx)
  const [exploded, setExploded] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [gridOpen, setGridOpen] = useState(false)
  const [orderOpen, setOrderOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState({})
  const [toast, setToast] = useState('')
  const [hoverPane, setHoverPane] = useState(-1)

  // opening transition
  const [introDone, setIntroDone] = useState(false)
  const [introVisible, setIntroVisible] = useState(true)

  // product-open delay (bigger reveal)
  const [heroReady, setHeroReady] = useState(false)
  const [infoReady, setInfoReady] = useState(false)

  // springs (kept as mutable refs so RAF loop is stable)
  const springs = useRef(null)
  if (!springs.current) {
    springs.current = {
      open: new Spring(3.6, 0.26, 0),
      scroll: new Spring(3.2, 0.25, 0),
      explode: new Spring(3.4, 0.24, 0),
      panes: CATEGORIES.map((c) => new Spring(3.8, 0.26, c.baseWeight)),
      hoverLift: CATEGORIES.map(() => new Spring(4.0, 0.26, 0)),
    }
  }
  const S = springs.current

  // DOM refs for direct spring-driven updates (matches reference behavior)
  const homeRef = useRef(null)
  const homeTitleRef = useRef(null)
  const panesWrapRef = useRef(null)
  const paneRefs = useRef([])
  const paneHeadRefs = useRef([])
  const paneCupRefs = useRef([])
  const detailRef = useRef(null)
  const infoRef = useRef(null)
  const stageRefs = useRef([])
  const explodeRef = useRef(null)
  const searchInputRef = useRef(null)
  const toastTimer = useRef(null)
  const wheelLock = useRef(false)
  const touchStartX = useRef(0)
  const lastTime = useRef(0)
  const rafRef = useRef(0)

  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false)
  useEffect(() => {
    const onR = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onR)
    return () => window.removeEventListener('resize', onR)
  }, [])

  // keep latest state for RAF/handlers
  const st = useRef({ view, catIdx, itemIdx, exploded, searchOpen, gridOpen, orderOpen, isMobile })
  st.current = { view, catIdx, itemIdx, exploded, searchOpen, gridOpen, orderOpen, isMobile }

  const currentCat = CATEGORIES[catIdx]
  const currentItem = currentCat.items[itemIdx]

  /* intro */
  useEffect(() => {
    const t1 = setTimeout(() => setIntroDone(true), 900)
    const t2 = setTimeout(() => setIntroVisible(false), 1650)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  /* product-open delay */
  useEffect(() => {
    if (view !== 'detail') return
    setHeroReady(false); setInfoReady(false)
    const a = setTimeout(() => setHeroReady(true), 260) // delay before big reveal
    const b = setTimeout(() => setInfoReady(true), 120)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [view, catIdx, itemIdx])

  /* toast auto-hide */
  useEffect(() => {
    if (!toast) return
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(toastTimer.current)
  }, [toast])

  /* sync hover springs */
  useEffect(() => {
    CATEGORIES.forEach((c, i) => {
      if (hoverPane === i) { S.panes[i].set(c.baseWeight * 1.48); S.hoverLift[i].set(1) }
      else if (hoverPane === -1) { S.panes[i].set(c.baseWeight); S.hoverLift[i].set(0) }
      else { S.panes[i].set(c.baseWeight * 0.86); S.hoverLift[i].set(0) }
    })
  }, [hoverPane, S])

  const cartCount = useMemo(() => Object.values(cart).reduce((s, e) => s + e.qty, 0), [cart])
  const cartTotal = useMemo(() => Object.values(cart).reduce((s, e) => s + e.qty * e.item.price, 0), [cart])
  const isDarkTheme = (view === 'home' && !searchOpen && !gridOpen) || orderOpen

  function closeOverlays() { setSearchOpen(false); setGridOpen(false); setOrderOpen(false) }

  // Sync route -> springs/view animation
  useEffect(() => {
    if (routeCatIdx >= 0) {
      const safeItem = Math.min(routeItemIdx, CATEGORIES[routeCatIdx].items.length - 1)
      setCatIdx(routeCatIdx)
      setItemIdx(safeItem)
      setExploded(false)
      S.explode.set(0, true)
      S.scroll.set(safeItem, st.current.view !== 'detail' || st.current.catIdx !== routeCatIdx)
      S.open.set(1)
      closeOverlays()
    } else {
      setExploded(false)
      S.explode.set(0)
      S.open.set(0)
      closeOverlays()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeCatIdx, routeItemIdx])

  function openCategory(cIdx, iIdx = 0) {
    closeOverlays()
    const cat = CATEGORIES[cIdx]
    if (!cat) return
    const safe = Math.max(0, Math.min(iIdx, cat.items.length - 1))
    setItemIdx(safe)
    S.scroll.set(safe, true)
    navigate(`/category/${cat.id}?item=${safe}`)
  }
  function goHome() {
    closeOverlays()
    navigate('/')
  }
  function selectItem(next) {
    const max = CATEGORIES[catIdx].items.length - 1
    const clamped = clamp(next, 0, max)
    if (clamped === itemIdx) return
    if (exploded) { setExploded(false); S.explode.set(0) }
    setItemIdx(clamped); S.scroll.set(clamped)
    const cat = CATEGORIES[catIdx]
    if (cat) navigate(`/category/${cat.id}?item=${clamped}`, { replace: true })
  }
  function toggleExplode() {
    const item = CATEGORIES[catIdx].items[itemIdx]
    if (!item.layers) return
    const next = !exploded
    setExploded(next); S.explode.set(next ? 1 : 0)
  }
  function addToCart(item) {
    setCart((p) => { const ex = p[item.id]; return { ...p, [item.id]: { item, qty: (ex?.qty || 0) + 1 } } })
    setToast(`تمت إضافة ${item.name} إلى طلبك`)
  }
  function changeQty(id, delta) {
    setCart((p) => { const e = p[id]; if (!e) return p; const q = e.qty + delta; const n = { ...p }; if (q <= 0) delete n[id]; else n[id] = { ...e, qty: q }; return n })
  }
  function confirmOrder() {
    if (cartCount === 0) return
    setToast('تم إرسال طلبك بنجاح! شكراً لاختيارك ضوح ☕')
    setCart({}); setTimeout(() => { closeOverlays(); goHome() }, 1000)
  }
  /* keyboard / wheel */
  useEffect(() => {
    function onKey(e) {
      const s = st.current
      if (e.key === 'Escape') {
        if (s.searchOpen || s.gridOpen || s.orderOpen) closeOverlays()
        else if (s.view === 'detail') goHome()
        return
      }
      if (s.view === 'detail' && !s.searchOpen && !s.gridOpen && !s.orderOpen) {
        if (e.key === 'ArrowDown') selectItem(s.itemIdx + 1)
        if (e.key === 'ArrowUp') selectItem(s.itemIdx - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Desktop (computer): scroll up/down (wheel)
  function onDetailWheel(e) {
    const s = st.current
    if (s.view !== 'detail' || s.searchOpen || s.gridOpen || s.orderOpen || s.isMobile) return
    const delta = e.deltaY
    if (wheelLock.current || Math.abs(delta) < 12) return
    wheelLock.current = true
    setTimeout(() => { wheelLock.current = false }, 140)
    selectItem(s.itemIdx + (delta > 0 ? 1 : -1))
  }
  // Mobile: swipe right/left (touch horizontal)
  function onTouchStart(e) { touchStartX.current = e.touches[0].clientX }
  function onTouchEnd(e) {
    if (!st.current.isMobile) return
    const dx = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(dx) > 42) selectItem(st.current.itemIdx + (dx > 0 ? 1 : -1))
  }

  /* RAF spring loop (drives home panes + detail stage exactly like reference) */
  useEffect(() => {
    function frame(now) {
      const dt = Math.min((now - (lastTime.current || now)) / 1000, 0.05)
      lastTime.current = now
      S.open.step(dt); S.scroll.step(dt); S.explode.step(dt)
      S.panes.forEach((p) => p.step(dt)); S.hoverLift.forEach((p) => p.step(dt))

      const openVal = S.open.x
      const { catIdx: cIdx, itemIdx: iIdx } = st.current

      // HOME
      const homeEl = homeRef.current
      const titleEl = homeTitleRef.current
      if (homeEl && titleEl) {
        if (openVal >= 0.995) {
          homeEl.style.visibility = 'hidden'
        } else {
          homeEl.style.visibility = 'visible'
          const W = window.innerWidth
          const H = window.innerHeight
          const padX = clamp(W * 0.025, 16, 40)
          const gap = clamp(W * 0.012, 10, 18)
          const innerW = W - padX * 2 - gap * (CATEGORIES.length - 1)
          const weights = S.panes.map((s) => s.x)
          const totalW = weights.reduce((a, b) => a + b, 0)
          const t = clamp(openVal * 1.15, 0, 1)
          titleEl.style.transform = `translateY(${-t * 50}px)`
          titleEl.style.opacity = `${1 - t}`

          let rightCursor = padX
          const baseTop = clamp(H * 0.28, 175, 240)
          const baseH = H - baseTop

          CATEGORIES.forEach((cat, idx) => {
            const pane = paneRefs.current[idx]
            const head = paneHeadRefs.current[idx]
            const cups = paneCupRefs.current[idx] || []
            if (!pane) return
            const w = (innerW * weights[idx]) / totalW
            const isSelected = idx === cIdx
            const lift = S.hoverLift[idx].x
            const bottomPad = lerp(28, 0, openVal) // bottom padding on first screen
            const x = isSelected ? lerp(rightCursor, 0, openVal) : rightCursor
            const paneW = isSelected ? lerp(w, W, openVal) : w
            const paneH = isSelected ? lerp(baseH + lift * 16 - 28, H, openVal) : baseH + lift * 16 - 28
            const radius = isSelected ? lerp(28, 0, openVal) : 28
            const yShift = isSelected ? 0 : openVal * 140

            pane.style.right = `${x}px`
            pane.style.bottom = `${bottomPad}px`
            pane.style.width = `${paneW}px`
            pane.style.height = `${paneH}px`
            pane.style.borderRadius = `${radius}px ${radius}px 0 0`
            pane.style.transform = `translateY(${yShift}px)`
            pane.style.opacity = isSelected ? '1' : `${clamp(1 - openVal * 1.6, 0, 1)}`
            pane.style.zIndex = isSelected && openVal > 0.01 ? '5' : '3'
            if (head) head.style.opacity = isSelected ? `${clamp(1 - openVal * 2.2, 0, 1)}` : '1'

            const nCups = cups.length
            cups.forEach((cup, j) => {
              if (!cup) return
              const mid = (nCups - 1) / 2
              const offset = j - mid
              const cupH = clamp(paneH * 0.56, 150, 320)
              const spread = (42 + lift * 38) * (1 - openVal)
              const rot = offset * (6 + lift * 5) * (1 - openVal)
              const tx = (paneW - cupH * 0.78) / 2 + offset * spread
              const ty = Math.abs(offset) * 18 - lift * 14
              const cupOpacity = j === 0 ? 1 : clamp(0.65 + lift * 0.35 - openVal * 1.4, 0, 1)
              cup.style.width = `${cupH * 0.78}px`
              cup.style.height = `${cupH}px`
              cup.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${1 + lift * 0.05})`
              cup.style.opacity = isSelected && j === 0 ? `${1 - openVal}` : `${cupOpacity}`
              cup.style.zIndex = j === 0 ? '3' : `${2 - j}`
            })
            rightCursor += w + gap
          })
        }
      }

      // DETAIL
      const detailEl = detailRef.current
      if (detailEl) {
        if (openVal <= 0.01) {
          detailEl.style.visibility = 'hidden'
          detailEl.style.pointerEvents = 'none'
        } else {
          detailEl.style.visibility = 'visible'
          detailEl.style.pointerEvents = st.current.view === 'detail' ? 'auto' : 'none'
          const cat = CATEGORIES[cIdx]
          const s = S.scroll.x
          const idx0 = clamp(Math.floor(s), 0, cat.items.length - 1)
          const idx1 = clamp(idx0 + 1, 0, cat.items.length - 1)
          const frac = s - idx0
          detailEl.style.background = lerpColor(cat.items[idx0].bg, cat.items[idx1].bg, frac)
          detailEl.style.opacity = `${clamp(openVal * 1.2, 0, 1)}`

          const H = window.innerHeight
          const explodeT = S.explode.x
          const items = stageRefs.current || []
          items.forEach((el, i) => {
            if (!el) return
            const d = i - s
            const absD = Math.abs(d)
            if (absD > 1.6) { el.style.visibility = 'hidden'; return }
            el.style.visibility = 'visible'
            const y = d * (H * 0.72)
            const scale = clamp(1 - absD * 0.16, 0.7, 1) * lerp(0.86, 1, openVal)
            const isCurrent = i === iIdx
            const baseOpacity = clamp(1 - absD * 0.85, 0, 0)
            void baseOpacity
            const op = clamp(1 - absD * 0.85, 0, 1)
            el.style.opacity = isCurrent && explodeT > 0.05 ? `${op * (1 - explodeT)}` : `${op}`
            el.style.transform = `translateY(${y}px) scale(${scale})`
          })

          const exWrap = explodeRef.current
          if (exWrap) {
            exWrap.style.opacity = `${clamp(explodeT * 3, 0, 1)}`
            const slices = exWrap.querySelectorAll('[data-slice]')
            if (slices.length === 3) {
              slices[0].style.transform = `translateY(${-explodeT * 105}px)`
              slices[1].style.transform = `translateY(0px)`
              slices[2].style.transform = `translateY(${explodeT * 105}px)`
            }
          }

          if (infoRef.current) {
            const infoSlide = (1 - openVal) * 28
            infoRef.current.style.transform = `translateY(${infoSlide}px)`
            infoRef.current.style.opacity = `${clamp(openVal * 1.3 - 0.15, 0, 1)}`
          }
        }
      }

      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(rafRef.current)
  }, [S])
  const searchResults = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return ALL_ITEMS.slice(0, 6)
    return ALL_ITEMS.filter((it) => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.catName.includes(q))
  }, [search])

  const orderEntries = Object.values(cart)

  return (
    <div id="app" className="relative w-screen h-screen overflow-hidden" style={{ background: 'var(--primary)' }}>
      {/* Intro / opening transition */}
      {introVisible && (
        <div className={`site-intro ${introDone ? 'hide' : ''}`}>
          <img src="/dooh-logo-transparent-53521624.png" alt="Dooh Cafe" className="site-intro-logo" />
        </div>
      )}

      {/* Top bar */}
      <header id="topbar" className="fixed top-0 left-0 right-0 h-[76px] px-5 md:px-9 flex items-center justify-between z-[60] pointer-events-none">
        <div className="flex items-center gap-3 md:gap-7 pointer-events-auto">
          {view === 'detail' && (
            <button
              onClick={goHome}
              className="md:hidden grid h-10 w-10 place-items-center rounded-full border-0 cursor-pointer"
              style={{ background: 'rgba(52,51,47,0.08)', color: 'var(--neutral)' }}
              aria-label="رجوع"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          )}
          <button onClick={goHome} className="brand-btn flex items-center py-1.5 bg-transparent border-0 cursor-pointer transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97]" aria-label="العودة للرئيسية">
            <img
              src="/dooh-logo-transparent-53521624.png"
              alt="ضوح | Dooh Cafe"
              className="block h-8 md:h-9 w-auto transition-[filter] duration-300"
              style={{ filter: isDarkTheme ? 'brightness(0) invert(0.96) sepia(0.08) saturate(0.4)' : 'none' }}
            />
          </button>
          <nav className={`hidden md:flex items-center gap-2 transition-all duration-300 ${view === 'detail' && !orderOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1.5 pointer-events-none'}`} aria-label="التصنيفات">
            {CATEGORIES.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => openCategory(idx, 0)}
                className="bg-transparent border-0 font-inherit text-[16px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer transition-colors"
                style={{ color: idx === catIdx ? 'var(--primary)' : 'rgba(52,51,47,0.48)', background: idx === catIdx ? 'rgba(145,69,53,0.12)' : 'transparent' }}
              >
                {c.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 pointer-events-auto">
          <button
            onClick={() => { closeOverlays(); setOrderOpen(true) }}
            className="h-[42px] px-[18px] rounded-full border-0 font-inherit text-[15px] font-extrabold flex items-center gap-2 cursor-pointer shadow-[0_6px_20px_rgba(52,51,47,0.18)] transition-all duration-200"
            style={{ background: 'var(--signature)', color: 'var(--neutral)', transform: cartCount > 0 ? 'scale(1)' : 'scale(0)', opacity: cartCount > 0 ? 1 : 0, pointerEvents: cartCount > 0 ? 'auto' : 'none' }}
            aria-label="طلبي"
          >
            <span>طلبي</span>
            <span className="min-w-[22px] h-[22px] px-1.5 rounded-full grid place-items-center text-[13px] font-extrabold" style={{ background: 'var(--primary)', color: 'var(--near-white)' }}>{cartCount}</span>
          </button>
          <button
            onClick={() => { closeOverlays(); setGridOpen(true) }}
            className="w-11 h-11 rounded-full border-0 bg-transparent grid place-items-center cursor-pointer transition-all duration-200 hover:scale-[1.06] active:scale-[0.94]"
            style={{ color: isDarkTheme ? 'var(--near-white)' : 'var(--neutral)' }}
            aria-label="القائمة كاملة" title="القائمة كاملة"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2.2" /><rect x="13" y="3" width="8" height="8" rx="2.2" /><rect x="3" y="13" width="8" height="8" rx="2.2" /><rect x="13" y="13" width="8" height="8" rx="2.2" /></svg>
          </button>
          <button
            onClick={() => { closeOverlays(); setSearchOpen(true); setTimeout(() => searchInputRef.current?.focus(), 120) }}
            className="w-11 h-11 rounded-full border-0 bg-transparent grid place-items-center cursor-pointer transition-all duration-200 hover:scale-[1.06] active:scale-[0.94]"
            style={{ color: isDarkTheme ? 'var(--near-white)' : 'var(--neutral)' }}
            aria-label="بحث" title="بحث"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><line x1="20" y1="20" x2="16.2" y2="16.2" /></svg>
          </button>
        </div>
      </header>
      {/* HOME VIEW */}
      <section
        ref={homeRef}
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ background: 'radial-gradient(circle at 20% 10%, #a24e3d 0%, var(--primary) 62%, var(--primary-deep) 100%)' }}
      >
        <div className="absolute top-[76px] right-5 md:right-9 left-5 md:left-9 z-[2] pointer-events-none">
          <h1
            ref={homeTitleRef}
            className="font-black leading-[1.08] tracking-[-0.02em] text-[clamp(38px,6.2vw,88px)]"
            style={{
              color: 'var(--near-white)',
              textShadow: '0 4px 24px rgba(52, 51, 47, 0.16)',
              opacity: introDone ? 1 : 0,
              transition: 'opacity 700ms ease',
            }}
          >
            وش جوّك اليوم؟
          </h1>
        </div>

        {/* Mobile home: responsive cards */}
        {isMobile ? (
          <div className="absolute inset-x-0 bottom-0 top-[146px] z-[3] overflow-y-auto px-4 pb-10 pt-1 no-scrollbar">
            <p className="mb-4 pr-1 text-[14px] font-bold" style={{ color: 'rgba(251,250,248,0.75)' }}>اختر القسم وابدأ الطلب</p>
            <div className="grid grid-cols-1 gap-3 pb-2">
              {CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  onClick={() => openCategory(idx, 0)}
                  className="relative flex items-center justify-between overflow-hidden rounded-[28px] text-right min-h-[148px] px-5 py-4 active:scale-[0.985] transition-transform"
                  style={{ background: cat.paneColor, boxShadow: '0 14px 30px rgba(52,51,47,0.20)' }}
                >
                  <div className="relative z-[2] flex-1">
                    <div className="text-[38px] font-black leading-[1.05]" style={{ color: 'var(--neutral)' }}>{cat.name}</div>
                    <div className="mt-3 inline-flex rounded-full px-3 py-1.5 text-[12px] font-extrabold" style={{ color: 'var(--primary)', background: 'rgba(251,250,248,0.5)' }}>
                      {cat.countLabel}
                    </div>
                  </div>
                  <div className="relative h-[128px] w-[128px] shrink-0 pointer-events-none rounded-[20px] grid place-items-center overflow-hidden" style={{ background: 'rgba(251,250,248,0.18)' }}>
                    <img
                      src={cat.items[0].img}
                      alt={cat.name}
                      className="h-[112px] w-[112px] object-contain object-center"
                      style={{ filter: 'drop-shadow(0 14px 18px rgba(52,51,47,0.22))' }}
                      loading="eager"
                    />
                  </div>
                </button>
              ))}
            </div>
            <div className="h-10" />
          </div>
        ) : (
          <>
            {/* Desktop spring panes */}
            <div ref={panesWrapRef} className="absolute inset-0 z-[3]" style={{ paddingBottom: 0 }}>
              {CATEGORIES.map((cat, idx) => (
                <div
                  key={cat.id}
                  ref={(el) => { paneRefs.current[idx] = el }}
                  className="pane-card absolute bottom-0 cursor-pointer overflow-hidden"
                  style={{ background: cat.paneColor, boxShadow: '0 18px 50px rgba(52,51,47,0.22)', willChange: 'transform,width,height,border-radius', paddingBottom: 24 }}
                  onMouseEnter={() => { if (st.current.view === 'home') setHoverPane(idx) }}
                  onMouseLeave={() => setHoverPane((h) => (h === idx ? -1 : h))}
                  onClick={() => openCategory(idx, 0)}
                >
                  <div ref={(el) => { paneHeadRefs.current[idx] = el }} className="relative px-[26px] pt-[26px] z-[4]" style={{ transition: 'opacity 0.25s ease' }}>
                    <div className="text-[clamp(28px,3vw,44px)] font-black leading-[1.15]" style={{ color: 'var(--neutral)' }}>{cat.name}</div>
                    <div className="text-[15px] font-bold mt-1" style={{ color: 'var(--primary)', opacity: 0.9 }}>{cat.countLabel}</div>
                  </div>
                  <div className="absolute inset-0 pointer-events-none">
                    {cat.items.slice(0, 3).map((it, j) => (
                      <img
                        key={it.id}
                        ref={(el) => { if (!paneCupRefs.current[idx]) paneCupRefs.current[idx] = []; paneCupRefs.current[idx][j] = el }}
                        src={it.img}
                        alt={it.name}
                        className="absolute bottom-0 left-0 object-contain"
                        style={{ transformOrigin: 'center bottom', filter: 'drop-shadow(0 18px 26px rgba(52, 51, 47, 0.22))', willChange: 'transform,opacity,width,height' }}
                        loading="eager"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-6 md:h-8 z-[4] pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(52,51,47,0.06), transparent)' }} />
          </>
        )}
      </section>
      {/* DETAIL VIEW (spring-driven, matches reference layout) */}
      <section
        ref={detailRef}
        className="absolute inset-0 z-20"
        style={{ visibility: 'hidden', pointerEvents: 'none' }}
        onWheel={onDetailWheel}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* rail */}
        <div className="fixed right-[26px] top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-[10px] z-30 max-h-[70vh] overflow-y-auto p-1.5 no-scrollbar">
          {currentCat.items.map((it, idx) => (
            <button
              key={it.id}
              onClick={() => selectItem(idx)}
              title={it.name}
              className="w-[64px] h-[64px] rounded-full overflow-hidden cursor-pointer grid place-items-center shrink-0 transition-all duration-200"
              style={{
                border: `2.5px solid ${idx === itemIdx ? 'var(--primary)' : 'transparent'}`,
                background: idx === itemIdx ? 'var(--near-white)' : 'rgba(251,250,248,0.65)',
                transform: idx === itemIdx ? 'scale(1.12)' : 'scale(1)',
                boxShadow: idx === itemIdx ? '0 6px 16px rgba(52, 51, 47, 0.16)' : 'none',
                padding: 0,
              }}
            >
              <img src={it.img} alt={it.name} className="w-full h-full object-cover object-center block" />
            </button>
          ))}
        </div>

        <div className="relative w-full h-full flex flex-col md:flex-row items-center justify-start md:justify-between px-5 md:pr-24 md:pl-[60px] pt-[132px] md:pt-20 pb-10 md:pb-10 overflow-y-auto md:overflow-visible gap-2 md:gap-4">
          {/* info */}
          <div ref={infoRef} className="w-full md:w-[min(500px,44vw)] z-[5] order-2 md:order-1 pb-6 md:pb-4">
            <div className="md:hidden mb-3 flex items-center justify-center">
              <span className="inline-flex rounded-full px-3 py-1.5 text-[12px] font-extrabold" style={{ background: 'rgba(251,250,248,0.55)', color: 'var(--neutral-muted)' }}>
                {currentCat.name} · {itemIdx + 1}/{currentCat.items.length}
              </span>
            </div>

            <h2 className="font-black leading-[1.05] tracking-[-0.02em] mb-3 md:mb-[18px] text-[clamp(42px,10vw,82px)] text-center md:text-right" style={{ color: 'var(--neutral)', wordBreak: 'keep-all' }}>
              {currentItem.name}
            </h2>
            <p className="text-[16px] md:text-[clamp(16px,1.35vw,20px)] font-semibold leading-[1.8] mb-5 md:mb-6 max-w-[520px] mx-auto md:mx-0 text-center md:text-right" style={{ color: 'var(--neutral-muted)' }}>
              {currentItem.desc}
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3 md:gap-[22px] flex-wrap mb-6 md:mb-7 text-[15px] md:text-[16px] font-extrabold" style={{ color: 'var(--neutral)' }}>
              <span className="inline-flex items-baseline gap-1.5 rounded-full px-3 py-2" style={{ background: 'rgba(251,250,248,0.55)' }}><span className="text-[22px] md:text-[20px] font-black" style={{ color: 'var(--primary)' }}>{currentItem.price}</span> ج.م</span>
              <span className="inline-flex items-baseline gap-1.5 rounded-full px-3 py-2" style={{ background: 'rgba(251,250,248,0.55)' }}><span className="text-[22px] md:text-[20px] font-black" style={{ color: 'var(--primary)' }}>{currentItem.cal}</span> سعرة</span>
              {currentItem.caff && <span className="rounded-full px-3 py-2" style={{ background: 'rgba(251,250,248,0.55)' }}>{currentItem.caff}</span>}
            </div>
            <div className="flex items-stretch md:items-center gap-3 md:gap-3.5 flex-col sm:flex-row sm:flex-wrap">
              <button
                onClick={() => addToCart(currentItem)}
                className="h-[54px] px-8 rounded-2xl border-0 font-inherit text-[17px] font-extrabold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto"
                style={{ background: 'var(--primary)', color: 'var(--near-white)', boxShadow: '0 10px 24px rgba(145, 69, 53, 0.28)' }}
              >
                أضفه لطلبي
              </button>
              {currentItem.layers && currentItem.layers.length === 3 && (
                <button
                  onClick={toggleExplode}
                  className="h-[54px] px-6 rounded-2xl font-inherit text-[16px] font-extrabold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
                  style={{ border: '2.5px solid var(--neutral)', background: 'transparent', color: 'var(--neutral)' }}
                >
                  {exploded ? 'رجّع الكوب' : 'وش داخله؟'}
                </button>
              )}
            </div>

            {/* mobile nav (thumbs) */}
            <div className="mt-7 flex md:hidden gap-3 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1 justify-start">
              {currentCat.items.map((it, idx) => (
                <button key={it.id} onClick={() => selectItem(idx)} className="shrink-0 rounded-2xl p-2 transition-all" style={{ width: 72, height: 72, background: idx === itemIdx ? 'rgba(251,250,248,0.85)' : 'rgba(251,250,248,0.38)', border: idx === itemIdx ? '2px solid rgba(145,69,53,0.35)' : '2px solid transparent', transform: idx === itemIdx ? 'scale(1.04)' : 'scale(1)' }}>
                  <img src={it.img} alt={it.name} className="h-full w-full object-contain object-center" loading="lazy" />
                </button>
              ))}
            </div>
          </div>

          {/* stage */}
          <div className="relative w-[min(520px,44vw)] h-[min(620px,76vh)] hidden md:grid place-items-center pointer-events-none">
            {currentCat.items.map((it, idx) => (
              <div
                key={it.id}
                ref={(el) => { stageRefs.current[idx] = el }}
                className="absolute w-full h-full grid place-items-center"
                style={{ willChange: 'transform, opacity' }}
              >
                {/* delayed "big" product reveal on open/switch */}
                <img
                  src={it.img}
                  alt={it.name}
                  className="max-w-[88%] max-h-[88%] object-contain"
                  style={{
                    filter: 'drop-shadow(0 28px 42px rgba(52, 51, 47, 0.24))',
                    opacity: heroReady || idx !== itemIdx ? 1 : 0,
                    transform: (heroReady || idx !== itemIdx) ? 'scale(1) translateY(0)' : 'scale(0.86) translateY(26px)',
                    transition: 'opacity 600ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)',
                  }}
                />
              </div>
            ))}

            {/* exploded layers */}
            {currentItem.layers && (
              <div ref={explodeRef} className="absolute inset-0 grid place-items-center pointer-events-none" style={{ opacity: 0 }}>
                <div data-slice className="absolute w-[88%] h-[88%] flex items-center justify-center" style={{ willChange: 'transform' }}>
                  <img src={currentItem.img} alt="" className="w-full h-full object-contain" style={{ clipPath: 'inset(0 0 64% 0)', filter: 'drop-shadow(0 16px 24px rgba(52,51,47,0.2))' }} />
                </div>
                <div data-slice className="absolute w-[88%] h-[88%] flex items-center justify-center" style={{ willChange: 'transform' }}>
                  <img src={currentItem.img} alt="" className="w-full h-full object-contain" style={{ clipPath: 'inset(37% 0 33% 0)', filter: 'drop-shadow(0 16px 24px rgba(52,51,47,0.2))' }} />
                </div>
                <div data-slice className="absolute w-[88%] h-[88%] flex items-center justify-center" style={{ willChange: 'transform' }}>
                  <img src={currentItem.img} alt="" className="w-full h-full object-contain" style={{ clipPath: 'inset(68% 0 0 0)', filter: 'drop-shadow(0 16px 24px rgba(52,51,47,0.2))' }} />
                </div>
                {[
                  { pos: '20%', text: currentItem.layers[0] },
                  { pos: '50%', text: currentItem.layers[1] },
                  { pos: '78%', text: currentItem.layers[2] },
                ].map((l, i) => (
                  <div key={i} className="absolute flex items-center gap-3.5 whitespace-nowrap" style={{ top: l.pos, right: 'calc(100% - 20px)', opacity: exploded ? 1 : 0, transform: exploded ? 'translateX(0)' : 'translateX(16px)', transition: 'opacity 0.2s ease, transform 0.2s cubic-bezier(0.22,1,0.36,1)' }}>
                    <span className="w-16 h-[2.5px] rounded-sm" style={{ background: 'var(--neutral)' }} />
                    <span className="text-[clamp(20px,2vw,28px)] font-extrabold" style={{ color: 'var(--neutral)' }}>{l.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* mobile product image */}
          <div className="md:hidden relative order-1 w-full grid place-items-center mt-1 mb-1">
            <div
              className="relative grid place-items-center overflow-hidden rounded-[28px]"
              style={{
                width: 'min(78vw, 320px)',
                height: '360px',
                background: 'rgba(251,250,248,0.18)',
              }}
            >
              <div className="absolute inset-x-[12%] bottom-[7%] h-[18px] rounded-[999px]" style={{ background: 'radial-gradient(closest-side, rgba(52,51,47,0.20), rgba(52,51,47,0))' }} />
              <img
                src={currentItem.img}
                alt={currentItem.name}
                className="relative z-[1] h-full w-full object-contain object-center"
                style={{
                  filter: 'drop-shadow(0 20px 28px rgba(52,51,47,0.22))',
                  opacity: heroReady ? 1 : 0,
                  transform: heroReady ? 'scale(1) translateY(0)' : 'scale(0.86) translateY(26px)',
                  transition: 'opacity 600ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)',
                }}
              />
            </div>
            {/* mobile dots */}
            <div className="mt-3 flex items-center justify-center gap-2">
              {currentCat.items.map((_, idx) => (
                <button key={idx} onClick={() => selectItem(idx)} aria-label={`item ${idx+1}`} className="h-2.5 rounded-full border-0 p-0 transition-all duration-200" style={{ width: idx === itemIdx ? 22 : 8, background: idx === itemIdx ? 'var(--primary)' : 'rgba(52,51,47,0.2)' }} />
              ))}
            </div>
          </div>
        </div>

        {/* mobile category nav */}
        <div className="absolute top-[82px] right-0 left-0 flex md:hidden gap-2 px-4 z-30 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((c, idx) => (
            <button key={c.id} onClick={() => openCategory(idx, 0)} className="shrink-0 rounded-full px-4 py-2 text-[13px] font-extrabold transition-all" style={{ background: idx === catIdx ? 'var(--primary)' : 'rgba(251,250,248,0.55)', color: idx === catIdx ? 'var(--near-white)' : 'rgba(52,51,47,0.72)', boxShadow: idx === catIdx ? '0 8px 18px rgba(145,69,53,0.2)' : 'none' }}>
              {c.name}
            </button>
          ))}
        </div>
      </section>
      {/* SEARCH OVERLAY */}
      <section className={`overlay-panel ${searchOpen ? 'open' : 'closed'} absolute inset-0 z-40`} style={{ background: 'var(--near-white)' }}>
        <div className="h-full px-6 md:px-12 pt-[108px] pb-9 flex flex-col justify-between">
          <div className="flex items-center gap-[18px] border-b-[3px] pb-3.5" style={{ borderColor: 'var(--neutral)' }}>
            <svg className="shrink-0" style={{ color: 'var(--primary)' }} width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" /><line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
            <input
              ref={searchInputRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="ابحث عن مشروبك..."
              autoComplete="off"
              className="flex-1 border-0 outline-none bg-transparent font-inherit font-black"
              style={{ fontSize: 'clamp(32px, 5vw, 68px)', color: 'var(--neutral)' }}
            />
            <button onClick={closeOverlays} className="w-11 h-11 rounded-full border-0 cursor-pointer text-[18px] font-extrabold" style={{ background: 'var(--secondary)', color: 'var(--neutral)' }} aria-label="إغلاق البحث">✕</button>
          </div>

          <div className="flex gap-5 overflow-x-auto py-6 px-1 items-end h-[62%] no-scrollbar">
            {searchResults.length === 0 ? (
              <div className="m-auto text-2xl font-bold" style={{ color: 'var(--neutral-muted)' }}>لا توجد نتائج مطابقة لـ "{search}"</div>
            ) : searchResults.map((it) => (
              <button
                key={it.id}
                onClick={() => openCategory(it.catIdx, it.itemIdx)}
                className="shrink-0 w-[240px] h-full max-h-[380px] rounded-[26px] px-[18px] pt-[22px] flex flex-col justify-between cursor-pointer overflow-hidden text-right transition-transform duration-300 hover:-translate-y-2.5"
                style={{ background: it.bg, boxShadow: '0 8px 18px rgba(52,51,47,0.06)' }}
              >
                <div>
                  <div className="text-[24px] font-black leading-[1.2]" style={{ color: 'var(--neutral)' }}>{it.name}</div>
                  <div className="text-[14px] font-bold mt-1" style={{ color: 'var(--primary)' }}>{it.catName} · {it.price} ج.م</div>
                </div>
                <img src={it.img} alt={it.name} className="w-full h-[210px] object-contain" style={{ filter: 'drop-shadow(0 12px 18px rgba(52, 51, 47, 0.18))' }} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GRID / FULL MENU OVERLAY */}
      <section className={`overlay-panel ${gridOpen ? 'open' : 'closed'} absolute inset-0 z-40 overflow-y-auto`} style={{ background: 'var(--near-white)' }}>
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 pt-28 pb-10">
          <div className="mb-7 flex items-center justify-between gap-4">
            <h2 className="text-[clamp(30px,4vw,48px)] font-black" style={{ color: 'var(--primary)' }}>القائمة كاملة</h2>
            <button onClick={closeOverlays} className="rounded-full px-5 py-2.5 text-[15px] font-extrabold cursor-pointer" style={{ border: '2px solid rgba(52,51,47,0.25)', color: 'var(--neutral)', background: 'transparent' }}>رجوع</button>
          </div>
          <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
            {ALL_ITEMS.map((it) => (
              <button key={it.id} onClick={() => openCategory(it.catIdx, it.itemIdx)} className="group relative rounded-[24px] p-5 pb-4 text-center transition-transform duration-200 hover:-translate-y-1.5" style={{ background: it.bg, boxShadow: '0 8px 24px rgba(52,51,47,0.08)' }}>
                <img src={it.img} alt={it.name} className="mx-auto mb-2 h-[180px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.04]" style={{ filter: 'drop-shadow(0 12px 14px rgba(52,51,47,0.18))' }} loading="lazy" />
                <div className="text-[20px] font-extrabold" style={{ color: 'var(--neutral)' }}>{it.name}</div>
                <div className="mt-1 text-[15px] font-bold" style={{ color: 'var(--primary)' }}>{it.price} ج.م</div>
                <span
                  onClick={(e) => { e.stopPropagation(); addToCart(it) }}
                  className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-full text-[22px] font-bold text-white shadow-[0_6px_14px_rgba(145,69,53,0.28)] cursor-pointer"
                  style={{ background: 'var(--primary)' }}
                  role="button"
                  aria-label={`إضافة ${it.name}`}
                >+</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER OVERLAY */}
      <section className={`overlay-panel ${orderOpen ? 'open' : 'closed'} absolute inset-0 z-50 overflow-auto`} style={{ background: 'radial-gradient(circle at 20% 10%, #a24e3d 0%, var(--primary) 62%, var(--primary-deep) 100%)' }}>
        <div className="mx-auto flex min-h-full max-w-[1280px] flex-col px-5 md:px-10 pt-28 pb-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-[clamp(34px,5vw,64px)] font-black leading-none" style={{ color: 'var(--near-white)' }}>طلبك جاهز</h2>
                <div className="text-left md:text-right">
                  <div className="text-sm font-bold" style={{ color: 'rgba(251,250,248,0.72)' }}>الإجمالي</div>
                  <div className="text-[32px] font-black" style={{ color: 'var(--signature)' }}>{cartTotal} ج.م</div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {orderEntries.length === 0 ? (
                  <div className="rounded-2xl p-6 text-[20px] font-bold" style={{ color: 'rgba(251,250,248,0.78)', background: 'rgba(251,250,248,0.06)' }}>
                    سلتك فارغة حالياً — اختر مشروبك المفضل!
                  </div>
                ) : orderEntries.map(({ item, qty }) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 border-b pb-4" style={{ borderColor: 'rgba(251,250,248,0.14)' }}>
                    <div className="flex items-center gap-4 min-w-0">
                      <img src={item.img} alt={item.name} className="h-16 w-14 object-contain shrink-0" />
                      <div className="min-w-0">
                        <div className="truncate text-[20px] font-extrabold" style={{ color: 'var(--near-white)' }}>{item.name}</div>
                        <div className="text-sm font-bold" style={{ color: 'rgba(251,250,248,0.68)' }}>{item.price} ج.م</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button onClick={() => changeQty(item.id, -1)} className="grid h-9 w-9 place-items-center rounded-full text-xl font-bold cursor-pointer" style={{ background: 'rgba(251,250,248,0.12)', color: 'var(--near-white)' }}>−</button>
                      <span className="min-w-[20px] text-center text-lg font-extrabold" style={{ color: 'var(--near-white)' }}>{qty}</span>
                      <button onClick={() => changeQty(item.id, 1)} className="grid h-9 w-9 place-items-center rounded-full text-xl font-bold cursor-pointer" style={{ background: 'rgba(251,250,248,0.12)', color: 'var(--near-white)' }}>+</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button onClick={confirmOrder} disabled={cartCount === 0} className="rounded-full px-7 py-3.5 text-[17px] font-extrabold transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer" style={{ background: 'var(--signature)', color: 'var(--neutral)' }}>تأكيد الطلب</button>
                <button onClick={closeOverlays} className="rounded-full px-7 py-3.5 text-[17px] font-extrabold cursor-pointer" style={{ background: 'transparent', color: 'var(--near-white)', border: '2px solid rgba(251,250,248,0.28)' }}>إضافة المزيد</button>
              </div>
            </div>

            <div className="flex flex-1 items-end justify-center gap-2 md:justify-end min-h-[180px] pt-6">
              {orderEntries.slice(0, 4).map(({ item }, i) => (
                <img key={item.id} src={item.img} alt={item.name} className="object-contain" style={{ height: `${180 - i * 18}px`, maxWidth: '28%', filter: 'drop-shadow(0 20px 24px rgba(0,0,0,0.22))', transform: `translateY(${i * 8}px)` }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Toast */}
      {toast && (
        <div className="toast-pop fixed bottom-6 left-1/2 z-[80] max-w-[90vw] rounded-full px-5 py-3 text-sm font-bold shadow-[0_10px_28px_rgba(52,51,47,0.22)]" style={{ background: 'var(--neutral)', color: 'var(--near-white)', transform: 'translateX(-50%)' }} role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  )
}
