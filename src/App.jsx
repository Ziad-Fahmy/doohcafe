import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/* ---------------- Data ---------------- */
const CATEGORIES = [
  {
    id: 'hot', name: 'حار', countLabel: '6 مشروبات', paneColor: '#F2C96B', baseWeight: 1.28,
    items: [
      { id: 'cappuccino', name: 'كابتشينو', desc: 'إسبريسو محمّص بعناية مع حليب مبخّر ورغوة مخملية غنية', cal: '140', caff: '75 ملغ كافيين', price: 75, bg: '#F8E9C8', img: '/items/cappuccino.png' },
      { id: 'latte', name: 'لاتيه كلاسيك', desc: 'جرعة إسبريسو متوازنة ممزوجة بحليب كريمي دافئ', cal: '165', caff: '75 ملغ كافيين', price: 75, bg: '#F6E4C6', img: '/items/latte.png' },
      { id: 'flat-white', name: 'فلات وايت', desc: 'دبل شوت إسبريسو مركز مع طبقة رقيقة من الميكروفوم', cal: '120', caff: '130 ملغ كافيين', price: 70, bg: '#F3DFC4', img: '/items/flat-white.png' },
      { id: 'mocha', name: 'موكا ساخنة', desc: 'إسبريسو غني مع شوكولاتة داكنة فاخرة وحليب مبخّر', cal: '240', caff: '80 ملغ كافيين', price: 85, bg: '#F0D8BE', img: '/items/mocha.png' },
      { id: 'cortado', name: 'كورتادو', desc: 'توازن مثالي بين جرعة الإسبريسو والحليب الدافئ بكمية متساوية', cal: '95', caff: '120 ملغ كافيين', price: 65, bg: '#F7E8CC', img: '/items/cortado.png' },
      { id: 'saudi-coffee', name: 'قهوة سعودية', desc: 'قهوة عربية أصيلة محمّصة بالهيل والزعفران الفاخر', cal: '15', caff: '60 ملغ كافيين', price: 55, bg: '#F5DDA6', img: '/items/saudi-coffee.png' },
    ],
  },
  {
    id: 'iced', name: 'بارد', countLabel: '6 مشروبات', paneColor: '#E88B8E', baseWeight: 1.25,
    items: [
      { id: 'iced-matcha-strawberry', name: 'ايس ماتشا فراولة', desc: 'مزيج فريد من الماتشا اليابانية الفاخرة والحليب وهريس الفراولة المنعشة', cal: '226', caff: '70 ملغ كافيين', price: 120, bg: '#F7DADB', img: '/items/iced-matcha-strawberry.png' },
      { id: 'iced-spanish-latte', name: 'سبانيش لاتيه بارد', desc: 'مشروب مثلج من قهوة الإسبريسو الباردة ممزوج بالحليب العادي والحليب المحلى', cal: '247', caff: '107.5 ملغ كافيين', price: 110, bg: '#F6D5D2', img: '/items/iced-spanish-latte.png' },
      { id: 'iced-caramel', name: 'ايس كراميل ماكياتو', desc: 'طبقات الحليب البارد والإسبريسو مع صوص الكراميل المملح', cal: '235', caff: '95 ملغ كافيين', price: 110, bg: '#F8DED8', img: '/items/iced-caramel.png' },
      { id: 'mojito', name: 'موهيتو ليمون نعناع', desc: 'مشروب مثلج ممزوج بعصير الليمون الطازج وأوراق النعناع المنعشة', cal: '169', caff: 'بدون كافيين', price: 80, bg: '#DCEEE2', img: '/items/mojito.png' },
      { id: 'passion-tea', name: 'ايس تي باشن فروت', desc: 'مشروب شاي بارد بنكهة فاكهة الباشن الاستوائية المنعشة', cal: '145', caff: '35 ملغ كافيين', price: 85, bg: '#F8E6C5', img: '/items/passion-tea.png' },
      { id: 'iced-americano', name: 'ايس أمريكانو', desc: 'دبل شوت إسبريسو فوق مكعبات الثلج والماء المفلتر البارد', cal: '15', caff: '150 ملغ كافيين', price: 60, bg: '#E7EDEA', img: '/items/iced-americano.png' },
    ],
  },
  {
    id: 'tea', name: 'شاي', countLabel: '3 أنواع', paneColor: '#A8D5BA', baseWeight: 1.0,
    items: [
      { id: 'red-tea', name: 'شاي أحمر', desc: 'أوراق الشاي الأسود المختارة مخمرة على الطريقة الكلاسيكية', cal: '5', caff: '45 ملغ كافيين', price: 35, bg: '#E6EFE6', img: '/items/red-tea.png' },
      { id: 'moroccan-tea', name: 'شاي مغربي', desc: 'شاي أخضر بالنعناع الطازج محضّر بمذاق متوازن ومنعش', cal: '45', caff: '30 ملغ كافيين', price: 55, bg: '#D9ECDD', img: '/items/moroccan-tea.png' },
      { id: 'karak', name: 'شاي كرك', desc: 'شاي أسود مطبوخ بالحليب المبخر والهيل والزعفران الدافئ', cal: '185', caff: '50 ملغ كافيين', price: 60, bg: '#EFE3C8', img: '/items/karak.png' },
    ],
  },
  {
    id: 'bakery', name: 'مخبوزات', countLabel: '4 أصناف', paneColor: '#E7C8A9', baseWeight: 1.15,
    items: [
      { id: 'croissant', name: 'كرواسون سادة', desc: 'كرواسون فرنسي مورّق مخبوز يومياً بالزبدة الفاخرة', cal: '254', caff: '', price: 60, bg: '#F6E4CB', img: '/items/croissant.png' },
      { id: 'cookie', name: 'كلاسيك كوكيز', desc: 'كوكيز لذيذة بقوام طري من الداخل ومقرمش مع قطع الشوكولاتة الداكنة', cal: '410', caff: '', price: 65, bg: '#F1DEC5', img: '/items/cookie.png' },
      { id: 'muffin', name: 'مافن التوت', desc: 'مافن طري مخبوز بحبات التوت الأحمر العصاري', cal: '330', caff: '', price: 70, bg: '#F6DEE0', img: '/items/muffin.png' },
      { id: 'honey-cake', name: 'كيكة العسل', desc: 'طبقات بسكويت العسل المحمّص مع كريمة الفانيليا الخفيفة', cal: '380', caff: '', price: 120, bg: '#F5E2C2', img: '/items/honey-cake.png' },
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

/* ---------------- Christmas components ---------------- */
function SantaHat({ className = '', style = {} }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const redId = `santaRed${uid}`
  const furId = `santaFur${uid}`
  const pomId = `santaPom${uid}`
  return (
    <svg
      viewBox="0 0 120 96"
      className={`pointer-events-none ${className}`}
      style={{ filter: 'drop-shadow(0 3px 5px rgba(25,10,10,0.28))', ...style }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={redId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F23848" />
          <stop offset="55%" stopColor="#D61C2B" />
          <stop offset="100%" stopColor="#A8101E" />
        </linearGradient>
        <linearGradient id={furId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E6EDF4" />
        </linearGradient>
        <radialGradient id={pomId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F3F6FA" />
          <stop offset="100%" stopColor="#DCE4EE" />
        </radialGradient>
      </defs>
      {/* cone */}
      <path d="M18 64 C22 34 48 12 86 20 C96 22 100 30 95 36 C84 46 86 56 102 64 Z" fill={`url(#${redId})`} />
      <path d="M18 64 C22 34 48 12 86 20 C58 24 42 44 40 64 Z" fill="#8F0B18" opacity="0.26" />
      <path d="M34 60 C40 38 56 24 74 22 C60 30 50 44 48 60 Z" fill="#FFFFFF" opacity="0.15" />
      {/* pom-pom */}
      <circle cx="96" cy="30" r="13" fill={`url(#${pomId})`} />
      {/* fluffy brim */}
      <circle cx="24" cy="62" r="9.5" fill={`url(#${furId})`} />
      <circle cx="41" cy="61" r="10" fill={`url(#${furId})`} />
      <circle cx="59" cy="60.5" r="10" fill={`url(#${furId})`} />
      <circle cx="77" cy="61" r="10" fill={`url(#${furId})`} />
      <circle cx="94" cy="62" r="9.5" fill={`url(#${furId})`} />
      <rect x="12" y="62" width="96" height="23" rx="11.5" fill={`url(#${furId})`} />
      <rect x="15" y="77" width="90" height="7" rx="3.5" fill="#CBD6E2" opacity="0.45" />
    </svg>
  )
}

function ChristmasLights() {
  const bulbs = useMemo(() => {
    const colors = ['#FF4D4D', '#FFD166', '#4CD97B', '#5BC0EB', '#FF8CC6']
    const n = 26
    return Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1)
      const y = 6 + 72 * t * (1 - t)
      const color = colors[i % colors.length]
      return { left: `${t * 100}%`, top: `${(y / 36) * 100}%`, color, delay: `${((i * 0.37) % 2.2).toFixed(2)}s` }
    })
  }, [])
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[36px] z-[6] overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1000 36" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path d="M0 6 Q500 42 1000 6" fill="none" stroke="#1B4330" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="absolute -translate-x-1/2 flex flex-col items-center"
          style={{ left: b.left, top: b.top, marginTop: '-2px' }}
        >
          <span className="w-[4px] h-[3px] rounded-[1px]" style={{ background: '#1B4330' }} />
          <span
            className="bulb-twinkle block h-[11px] w-[8px] rounded-b-full rounded-t-[4px]"
            style={{ background: b.color, boxShadow: `0 0 10px 2px ${b.color}88`, animationDelay: b.delay }}
          />
        </span>
      ))}
    </div>
  )
}

function Snowfall() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = window.innerWidth
    let h = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0
    let last = performance.now()

    const makeFlake = (randomY) => ({
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -8 - Math.random() * 20,
      r: 1.1 + Math.random() * 2.6,
      vy: 22 + Math.random() * 44,
      vx: -8 + Math.random() * 16,
      alpha: 0.35 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      sway: 10 + Math.random() * 22,
      swaySpeed: 0.6 + Math.random() * 1.1,
    })

    let flakes = []
    const initFlakes = () => {
      const count = Math.min(105, Math.max(42, Math.floor((w * h) / 15000)))
      flakes = Array.from({ length: count }, () => makeFlake(true))
    }

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initFlakes()
    }
    resize()
    window.addEventListener('resize', resize)

    let elapsed = 0
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      elapsed += dt
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.vy * dt
        f.x += (f.vx + Math.sin(elapsed * f.swaySpeed + f.phase) * f.sway) * dt
        if (f.y > h + 8 || f.x < -20 || f.x > w + 20) {
          Object.assign(f, makeFlake(false))
          f.x = Math.random() * w
        }
        ctx.beginPath()
        ctx.globalAlpha = f.alpha
        ctx.fillStyle = '#FFFFFF'
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={canvasRef} className="fixed inset-0 z-[130] pointer-events-none" aria-hidden="true" />
}

function SiteFooter({ variant = 'card', dark = true, onOpenCategory, onOpenGrid, onGoHome, showGridLink = true, footerRef = null }) {
  const year = new Date().getFullYear()
  const logoFilter = dark ? 'brightness(0) invert(0.96) sepia(0.08) saturate(0.4)' : 'none'
  const linkColor = dark ? 'var(--near-white)' : 'var(--neutral)'
  const chipBg = dark ? 'rgba(255,255,255,0.12)' : 'rgba(185,28,44,0.08)'
  const chipHoverBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(185,28,44,0.15)'
  const mutedText = dark ? 'rgba(255,253,248,0.78)' : 'var(--neutral-muted)'

  const [hovered, setHovered] = useState('')

  const catBtn = (cat, idx) => (
    <button
      key={cat.id}
      type="button"
      onClick={() => onOpenCategory(idx)}
      onMouseEnter={() => setHovered(`c${idx}`)}
      onMouseLeave={() => setHovered('')}
      className="rounded-full px-3.5 py-1.5 text-[13px] md:text-[14px] font-extrabold border-0 cursor-pointer transition-all duration-200"
      style={{
        color: hovered === `c${idx}` ? (dark ? '#FFE29A' : 'var(--primary)') : linkColor,
        background: hovered === `c${idx}` ? chipHoverBg : chipBg,
      }}
    >
      {cat.name}
    </button>
  )

  if (variant === 'bar') {
    return (
      <footer
        ref={footerRef}
        className="hidden md:flex absolute bottom-0 inset-x-0 h-[52px] z-[5] items-center justify-between gap-4 px-6 lg:px-9"
        style={{
          background: 'linear-gradient(90deg, var(--primary-deep) 0%, #991525 50%, var(--primary-deep) 100%)',
          borderTop: '1px solid rgba(245, 200, 76, 0.32)',
        }}
      >
        <div className="flex items-center gap-3 shrink-0">
          <img src="/dooh-logo-transparent-53521624.png" alt="ضوح | Dooh Cafe" className="h-5 w-auto" style={{ filter: logoFilter }} />
          <span className="text-[12px] font-bold" style={{ color: mutedText }}>© {year}</span>
        </div>
        <nav className="flex items-center gap-2" aria-label="روابط الفوتر">
          {CATEGORIES.map((cat, idx) => catBtn(cat, idx))}
          <button
            type="button"
            onClick={onOpenGrid}
            onMouseEnter={() => setHovered('grid')}
            onMouseLeave={() => setHovered('')}
            className="rounded-full px-3.5 py-1.5 text-[13px] font-extrabold border-0 cursor-pointer transition-all duration-200"
            style={{ color: '#FFE29A', background: hovered === 'grid' ? 'rgba(245,200,76,0.22)' : 'rgba(245,200,76,0.12)' }}
          >
            القائمة كاملة
          </button>
        </nav>
        <div className="hidden lg:block text-[13px] font-extrabold shrink-0" style={{ color: '#FFE29A' }}>
          🎄 ميلاد مجيد وكل سنة وأنتم طيبين
        </div>
      </footer>
    )
  }

  return (
    <footer
      className="relative overflow-hidden rounded-[28px] px-5 pt-6 pb-5 md:px-8 md:pt-7 md:pb-6"
      style={{
        background: dark
          ? 'linear-gradient(145deg, #9E1624 0%, var(--primary-deep) 100%)'
          : 'linear-gradient(145deg, #FFF7EA 0%, #FCEBE6 100%)',
        border: dark ? '1px solid rgba(245, 200, 76, 0.26)' : '1px solid rgba(185, 28, 44, 0.14)',
        boxShadow: dark ? '0 16px 32px rgba(20,5,8,0.22)' : '0 12px 28px rgba(37,51,43,0.07)',
      }}
    >
      {/* mini Christmas lights along the top edge */}
      <div className="pointer-events-none absolute inset-x-5 top-2 flex justify-between" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => {
          const colors = ['#FF5A5A', '#FFD166', '#4CD97B', '#5BC0EB', '#FF8CC6']
          const c = colors[i % colors.length]
          return (
            <span
              key={i}
              className="bulb-twinkle block h-[7px] w-[5px] rounded-full"
              style={{ background: c, boxShadow: `0 0 8px 1px ${c}88`, animationDelay: `${(i * 0.31 % 2.2).toFixed(2)}s` }}
            />
          )
        })}
      </div>

      <div className="mt-2 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="relative inline-block">
            <img src="/dooh-logo-transparent-53521624.png" alt="ضوح | Dooh Cafe" className="h-9 w-auto block" style={{ filter: logoFilter }} />
            <SantaHat
              className="absolute"
              style={{ width: 28, left: -6, top: -12, transform: 'rotate(-12deg)', transformOrigin: '50% 80%' }}
            />
          </div>
          <div className="text-[12px] md:text-[13px] font-bold leading-snug" style={{ color: mutedText }}>
            قهوة مختصة ومخبوزات طازة كل يوم
          </div>
        </div>
        <div className="rounded-full px-3 py-1 text-[12px] font-extrabold" style={{ color: '#FFE29A', background: dark ? 'rgba(255,255,255,0.12)' : 'rgba(185,28,44,0.1)' }}>
          🎄 كل سنة وأنتم طيبين
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 text-[12px] font-black tracking-wide" style={{ color: dark ? '#FFE29A' : 'var(--primary)' }}>الأقسام</div>
          <div className="flex flex-wrap gap-2">{CATEGORIES.map((cat, idx) => catBtn(cat, idx))}</div>
        </div>
        <div>
          <div className="mb-2 text-[12px] font-black tracking-wide" style={{ color: dark ? '#FFE29A' : 'var(--primary)' }}>روابط سريعة</div>
          <div className="flex flex-wrap items-center gap-2">
            {showGridLink && (
              <button
                type="button"
                onClick={onOpenGrid}
                className="rounded-full px-3.5 py-1.5 text-[13px] font-extrabold border-0 cursor-pointer transition-opacity hover:opacity-90"
                style={{ color: '#25332B', background: 'var(--signature)' }}
              >
                القائمة كاملة
              </button>
            )}
            <button
              type="button"
              onClick={onGoHome}
              onMouseEnter={() => setHovered('home')}
              onMouseLeave={() => setHovered('')}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-extrabold border-0 cursor-pointer transition-all duration-200"
              style={{ color: linkColor, background: hovered === 'home' ? chipHoverBg : chipBg }}
            >
              الرئيسية
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold" style={{ borderTop: dark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(185,28,44,0.12)', color: mutedText }}>
        <span>© {year} ضوح | Dooh Cafe — جميع الحقوق محفوظة</span>
        <span>صُنع بكل حب لموسم الأعياد ✨</span>
      </div>
    </footer>
  )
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
      panes: CATEGORIES.map((c) => new Spring(3.8, 0.26, c.baseWeight)),
      hoverLift: CATEGORIES.map(() => new Spring(4.0, 0.26, 0)),
    }
  }
  const S = springs.current

  // DOM refs for direct spring-driven updates (matches reference behavior)
  const homeRef = useRef(null)
  const homeTitleRef = useRef(null)
  const mobileHomeListRef = useRef(null)
  const homeFooterRef = useRef(null)
  const panesWrapRef = useRef(null)
  const paneRefs = useRef([])
  const paneHeadRefs = useRef([])
  const paneCupRefs = useRef([])
  const detailRef = useRef(null)
  const infoRef = useRef(null)
  const stageRefs = useRef([])
  const searchInputRef = useRef(null)
  const toastTimer = useRef(null)
  const wheelLock = useRef(false)
  const touchStartX = useRef(0)
  const touchStartY = useRef(0)
  const lastTime = useRef(0)
  const rafRef = useRef(0)

  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false)
  useEffect(() => {
    const onR = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onR)
    return () => window.removeEventListener('resize', onR)
  }, [])

  // keep latest state for RAF/handlers
  const st = useRef({ view, catIdx, itemIdx, searchOpen, gridOpen, orderOpen, isMobile })
  st.current = { view, catIdx, itemIdx, searchOpen, gridOpen, orderOpen, isMobile }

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
      S.scroll.set(safeItem, st.current.view !== 'detail' || st.current.catIdx !== routeCatIdx)
      S.open.set(1)
      closeOverlays()
    } else {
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
  function selectItem(next, wrap = false) {
    const len = CATEGORIES[catIdx].items.length
    const max = len - 1
    const didWrap = wrap && (next < 0 || next > max)
    const target = didWrap ? ((next % len) + len) % len : clamp(next, 0, max)
    if (target === itemIdx) return
    setItemIdx(target); S.scroll.set(target, didWrap)
    const cat = CATEGORIES[catIdx]
    if (cat) navigate(`/category/${cat.id}?item=${target}`, { replace: true })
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
  // Mobile: swipe right/left (touch horizontal), loops back to first item at the end
  function onTouchStart(e) {
    if (e.target.closest('.overflow-x-auto')) { touchStartX.current = null; return }
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }
  function onTouchEnd(e) {
    if (!st.current.isMobile || touchStartX.current == null) return
    const dx = touchStartX.current - e.changedTouches[0].clientX
    const dy = (touchStartY.current || 0) - e.changedTouches[0].clientY
    touchStartX.current = null
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      selectItem(st.current.itemIdx + (dx > 0 ? 1 : -1), true)
    }
  }

  /* RAF spring loop (drives home panes + detail stage exactly like reference) */
  useEffect(() => {
    function frame(now) {
      const dt = Math.min((now - (lastTime.current || now)) / 1000, 0.05)
      lastTime.current = now
      S.open.step(dt); S.scroll.step(dt)
      S.panes.forEach((p) => p.step(dt)); S.hoverLift.forEach((p) => p.step(dt))

      const openVal = S.open.x
      const { catIdx: cIdx, itemIdx: iIdx } = st.current

      // HOME
      const homeEl = homeRef.current
      const titleEl = homeTitleRef.current
      if (homeEl) {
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
          if (titleEl) {
            titleEl.style.transform = `translateY(${-t * 50}px)`
            titleEl.style.opacity = `${1 - t}`
          }
          if (homeFooterRef.current) {
            homeFooterRef.current.style.opacity = `${clamp(1 - openVal * 5, 0, 1)}`
            homeFooterRef.current.style.pointerEvents = openVal > 0.02 ? 'none' : 'auto'
          }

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
            const bottomPad = lerp(52, 0, openVal) // leave room for desktop footer bar
            const x = isSelected ? lerp(rightCursor, 0, openVal) : rightCursor
            const paneW = isSelected ? lerp(w, W, openVal) : w
            const paneH = isSelected ? lerp(baseH + lift * 16 - bottomPad, H, openVal) : baseH + lift * 16 - bottomPad
            const radius = isSelected ? lerp(28, 0, openVal) : 28
            const yShift = isSelected ? 0 : openVal * 140

            pane.style.right = `${x}px`
            pane.style.bottom = `${bottomPad}px`
            pane.style.width = `${paneW}px`
            pane.style.height = `${paneH}px`
            pane.style.borderRadius = `${radius}px ${radius}px 0 ${radius}px`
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
          const items = stageRefs.current || []
          items.forEach((el, i) => {
            if (!el) return
            const d = i - s
            const absD = Math.abs(d)
            if (absD > 1.6) { el.style.visibility = 'hidden'; return }
            el.style.visibility = 'visible'
            const y = d * (H * 0.72)
            const scale = clamp(1 - absD * 0.16, 0.7, 1) * lerp(0.86, 1, openVal)
            const op = clamp(1 - absD * 0.85, 0, 1)
            el.style.opacity = `${op}`
            el.style.transform = `translateY(${y}px) scale(${scale})`
          })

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
  const inFlowTopbar = isMobile && view === 'home' && !searchOpen && !gridOpen && !orderOpen

  const topbar = (
    <header
      id="topbar"
      className={inFlowTopbar
        ? 'relative w-full h-[76px] shrink-0 px-5 flex items-center justify-between pointer-events-none'
        : 'fixed top-0 left-0 right-0 h-[76px] px-5 md:px-9 flex items-center justify-between z-[60] pointer-events-none'}
    >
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
        <button
          onClick={() => { goHome(); if (inFlowTopbar) mobileHomeListRef.current?.scrollTo({ top: 0, behavior: 'smooth' }) }}
          className="brand-btn flex items-center py-1.5 bg-transparent border-0 cursor-pointer transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97]"
          aria-label="العودة للرئيسية"
        >
          <span className="relative inline-flex items-center">
            <img
              src="/dooh-logo-transparent-53521624.png"
              alt="ضوح | Dooh Cafe"
              className="block h-8 md:h-9 w-auto transition-[filter] duration-300"
              style={{ filter: isDarkTheme ? 'brightness(0) invert(0.96) sepia(0.08) saturate(0.4)' : 'none' }}
            />
            <SantaHat
              className="absolute"
              style={{ width: 38, left: '-8%', top: '-14px', transform: 'rotate(-12deg)', transformOrigin: '50% 80%' }}
            />
          </span>
        </button>
        <nav className={`hidden md:flex items-center gap-2 transition-all duration-300 ${view === 'detail' && !orderOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-1.5 pointer-events-none'}`} aria-label="التصنيفات">
          {CATEGORIES.map((c, idx) => (
            <button
              key={c.id}
              onClick={() => openCategory(idx, 0)}
              className="bg-transparent border-0 font-inherit text-[16px] font-bold px-3.5 py-1.5 rounded-full cursor-pointer transition-colors"
              style={{ color: idx === catIdx ? 'var(--primary)' : 'rgba(37,51,43,0.55)', background: idx === catIdx ? 'rgba(185,28,44,0.12)' : 'transparent' }}
            >
              {c.name}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2.5 pointer-events-auto">
        <button
          onClick={() => { closeOverlays(); setOrderOpen(true) }}
          className="relative h-[42px] px-[18px] rounded-full border-0 font-inherit text-[15px] font-extrabold flex items-center gap-2 cursor-pointer shadow-[0_6px_20px_rgba(52,51,47,0.18)] transition-all duration-200"
          style={{ background: 'var(--signature)', color: 'var(--neutral)', transform: cartCount > 0 ? 'scale(1)' : 'scale(0)', opacity: cartCount > 0 ? 1 : 0, pointerEvents: cartCount > 0 ? 'auto' : 'none' }}
          aria-label="طلبي"
        >
          <SantaHat
            className="absolute"
            style={{ width: 28, left: -2, top: -12, transform: 'rotate(-14deg)', transformOrigin: '50% 80%' }}
          />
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
  )

  return (
    <div id="app" className="relative w-screen h-screen overflow-hidden" style={{ background: 'var(--primary)' }}>
      <Snowfall />
      {/* Intro / opening transition */}
      {introVisible && (
        <div className={`site-intro ${introDone ? 'hide' : ''}`}>
          <ChristmasLights />
          <div className="site-intro-logo-wrap">
            <img src="/dooh-logo-transparent-53521624.png" alt="Dooh Cafe" className="site-intro-logo" />
            <SantaHat
              className="absolute"
              style={{ width: '25%', left: '-6%', top: '-66%', transform: 'rotate(-12deg)', transformOrigin: '50% 80%' }}
            />
          </div>
          <div className="mt-8 rounded-full px-6 py-4 text-[14px] md:text-[17px] font-extrabold leading-snug tracking-wide" style={{ color: '#FFE29A', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,226,154,0.35)' }}>
            🎄 ميلاد مجيد · كل سنة وأنتم طيبين ✨
          </div>
        </div>
      )}

      {/* Top bar (fixed on detail / overlays / desktop; in-flow inside mobile home scroll) */}
      {!inFlowTopbar && topbar}
      {/* HOME VIEW */}
      <section
        ref={homeRef}
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ background: 'radial-gradient(circle at 20% 10%, #D83446 0%, var(--primary) 62%, var(--primary-deep) 100%)' }}
      >
        {!isMobile && <ChristmasLights />}
        {!isMobile && (
          <div
            ref={homeTitleRef}
            className="absolute top-[76px] right-9 left-9 z-[2] pointer-events-none flex items-center gap-6"
            style={{
              opacity: introDone ? 1 : 0,
              transition: 'opacity 700ms ease',
            }}
          >
            <h1
              className="font-black mb-0 leading-[1.08] tracking-[-0.02em] text-[clamp(38px,6.2vw,88px)]"
              style={{
                color: 'var(--near-white)',
                textShadow: '0 4px 24px rgba(52, 51, 47, 0.16)',
              }}
            >
              إيه مودك النهارده؟
            </h1>

            <div className="mt-0 mb-0 inline-flex items-center gap-2.5 rounded-full px-6 py-4 text-[15px] font-extrabold leading-snug shrink-0" style={{ color: '#FFE29A', background: 'rgba(255,255,255,0.13)', border: '1px solid rgba(255,226,154,0.28)' }}>
              <span>🎄</span> ميلاد مجيد وكل سنة وأنتم طيبين
            </div>
          </div>
        )}

        {/* Mobile home: single normal scroll flow (header + title hide on scroll) */}
        {isMobile ? (
          <div ref={mobileHomeListRef} className="absolute inset-0 z-[3] overflow-y-auto px-4 pb-8 pt-0 no-scrollbar touch-pan-y" style={{ WebkitOverflowScrolling: 'touch' }}>
            <div className="relative h-[30px] w-full pointer-events-none -mx-4"><ChristmasLights /></div>
            {inFlowTopbar && topbar}
            <div
              className="px-1 pt-2"
              style={{ opacity: introDone ? 1 : 0, transition: 'opacity 700ms ease' }}
            >
              <h1
                className="font-black mb-5 leading-[1.08] tracking-[-0.02em] text-[clamp(30px,8.8vw,34px)]"
                style={{ color: 'var(--near-white)', textShadow: '0 4px 24px rgba(52, 51, 47, 0.16)' }}
              >
                إيه مودك النهارده؟
              </h1>
              <div className="mt-3 inline-flex items-center gap-2.5 rounded-full px-6 py-4 text-[13px] font-extrabold leading-snug" style={{ color: '#FFE29A', background: 'rgba(255,255,255,0.13)', border: '1px solid rgba(255,226,154,0.28)' }}>
                <span>🎄</span> ميلاد مجيد وكل سنة وأنتم طيبين
              </div>
            </div>
            <p className="mt-7 mb-4 pr-1 text-[14px] font-bold" style={{ color: 'rgba(255,253,248,0.82)' }}>اختر القسم وابدأ الطلب</p>
            <div className="grid grid-cols-1 gap-5 pb-2">
              {CATEGORIES.map((cat, idx) => (
                <div key={cat.id} className="relative">
                  <button
                    onClick={() => openCategory(idx, 0)}
                    className="relative flex items-center justify-between overflow-hidden rounded-[28px] text-right min-h-[156px] w-full pr-5 pl-3 py-4 active:scale-[0.985] transition-transform"
                    style={{ background: cat.paneColor, boxShadow: '0 14px 30px rgba(20,5,8,0.24)', borderBottomRightRadius: 0 }}
                  >
                    <div className="relative z-[4] flex-1 min-w-0">
                      <div className="text-[32px] min-[400px]:text-[36px] font-black leading-[1.1] whitespace-nowrap" style={{ color: 'var(--neutral)' }}>{cat.name}</div>
                      <div className="mt-3 inline-flex rounded-full px-3 py-1.5 text-[12px] font-extrabold" style={{ color: 'var(--primary)', background: 'rgba(255,253,248,0.65)' }}>
                        {cat.countLabel}
                      </div>
                    </div>
                    <div className="relative z-[3] self-end -mb-1 h-[134px] w-[150px] min-[400px]:w-[166px] shrink-0 pointer-events-none">
                      {cat.items.slice(0, 3).map((it, j) => {
                        const offset = j - 1
                        return (
                          <img
                            key={it.id}
                            src={it.img}
                            alt={it.name}
                            className="absolute bottom-0 left-1/2 h-[118px] w-[88px] min-[400px]:h-[126px] min-[400px]:w-[94px] object-contain object-bottom"
                            style={{
                              transformOrigin: 'center bottom',
                              transform: `translateX(${-50 + offset * 44}%) translateY(${Math.abs(offset) * 12}px) rotate(${offset * 9}deg)`,
                              opacity: offset === 0 ? 1 : 0.94,
                              zIndex: offset === 0 ? 3 : offset < 0 ? 2 : 1,
                              filter: 'drop-shadow(0 14px 20px rgba(52,51,47,0.22))',
                            }}
                            loading="eager"
                          />
                        )
                      })}
                    </div>
                  </button>
                  <SantaHat
                    className="absolute z-[5]"
                    style={{ width: 46, left: 14, top: -13, transform: 'rotate(-14deg)', transformOrigin: '50% 80%' }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-10 pb-4">
              <SiteFooter
                variant="card"
                dark
                onOpenCategory={(i) => openCategory(i, 0)}
                onOpenGrid={() => { closeOverlays(); setGridOpen(true) }}
                onGoHome={() => { goHome(); mobileHomeListRef.current?.scrollTo({ top: 0, behavior: 'smooth' }) }}
              />
            </div>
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
                    <SantaHat
                      className="absolute"
                      style={{ width: 68, left: 16, top: 14, transform: 'rotate(-14deg)', transformOrigin: '50% 80%' }}
                    />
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
          </>
        )}
        {!isMobile && (
          <SiteFooter
            variant="bar"
            footerRef={homeFooterRef}
            onOpenCategory={(i) => openCategory(i, 0)}
            onOpenGrid={() => { closeOverlays(); setGridOpen(true) }}
            onGoHome={goHome}
          />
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
              <img src={it.img} alt={it.name} className="w-full h-full object-contain object-center block p-1" />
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
                className="relative h-[54px] px-8 rounded-2xl border-0 font-inherit text-[17px] font-extrabold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto"
                style={{ background: 'var(--primary)', color: 'var(--near-white)', boxShadow: '0 10px 24px rgba(185, 28, 44, 0.28)' }}
              >
                <SantaHat
                  className="absolute"
                  style={{ width: 30, left: 2, top: -17, transform: 'rotate(-16deg)', transformOrigin: '50% 80%' }}
                />
                أضفه لطلبي
              </button>
            </div>

            {/* mobile nav (thumbs) */}
            <div className="mt-7 flex md:hidden gap-3 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1 justify-start">
              {currentCat.items.map((it, idx) => (
                <button key={it.id} onClick={() => selectItem(idx)} className="shrink-0 rounded-2xl p-2 transition-all" style={{ width: 72, height: 72, background: idx === itemIdx ? 'rgba(255,253,248,0.85)' : 'rgba(255,253,248,0.38)', border: idx === itemIdx ? '2px solid rgba(185,28,44,0.35)' : '2px solid transparent', transform: idx === itemIdx ? 'scale(1.04)' : 'scale(1)' }}>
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
            <button key={c.id} onClick={() => openCategory(idx, 0)} className="shrink-0 rounded-full px-4 py-2 text-[13px] font-extrabold transition-all" style={{ background: idx === catIdx ? 'var(--primary)' : 'rgba(251,250,248,0.55)', color: idx === catIdx ? 'var(--near-white)' : 'rgba(52,51,47,0.72)', boxShadow: idx === catIdx ? '0 8px 18px rgba(185,28,44,0.2)' : 'none' }}>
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
                className="relative shrink-0 w-[240px] h-full max-h-[380px] rounded-[26px] px-[18px] pt-[22px] flex flex-col justify-between cursor-pointer overflow-hidden text-right transition-transform duration-300 hover:-translate-y-2.5"
                style={{ background: it.bg, boxShadow: '0 8px 18px rgba(52,51,47,0.06)' }}
              >
                <SantaHat
                  className="absolute z-[3]"
                  style={{ width: 38, left: 8, top: 8, transform: 'rotate(-14deg)', transformOrigin: '50% 80%' }}
                />
                <div className="pl-12">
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
                <SantaHat
                  className="absolute z-[3]"
                  style={{ width: 44, right: 12, top: -13, transform: 'rotate(14deg)', transformOrigin: '50% 80%' }}
                />
                <img src={it.img} alt={it.name} className="mx-auto mb-2 h-[180px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.04]" style={{ filter: 'drop-shadow(0 12px 14px rgba(52,51,47,0.18))' }} loading="lazy" />
                <div className="text-[20px] font-extrabold" style={{ color: 'var(--neutral)' }}>{it.name}</div>
                <div className="mt-1 text-[15px] font-bold" style={{ color: 'var(--primary)' }}>{it.price} ج.م</div>
                <span
                  onClick={(e) => { e.stopPropagation(); addToCart(it) }}
                  className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-full text-[22px] font-bold text-white shadow-[0_6px_14px_rgba(185,28,44,0.28)] cursor-pointer"
                  style={{ background: 'var(--primary)' }}
                  role="button"
                  aria-label={`إضافة ${it.name}`}
                >+</span>
              </button>
            ))}
          </div>
          <div className="mt-16">
            <SiteFooter
              variant="card"
              dark={false}
              showGridLink={false}
              onOpenCategory={(i) => openCategory(i, 0)}
              onOpenGrid={() => { closeOverlays(); setGridOpen(true) }}
              onGoHome={() => goHome()}
            />
          </div>
        </div>
      </section>

      {/* ORDER OVERLAY */}
      <section className={`overlay-panel ${orderOpen ? 'open' : 'closed'} absolute inset-0 z-50 overflow-auto`} style={{ background: 'radial-gradient(circle at 20% 10%, #D83446 0%, var(--primary) 62%, var(--primary-deep) 100%)' }}>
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
                <button onClick={confirmOrder} disabled={cartCount === 0} className="relative rounded-full px-7 py-3.5 text-[17px] font-extrabold transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer" style={{ background: 'var(--signature)', color: 'var(--neutral)' }}>
                  <SantaHat
                    className="absolute"
                    style={{ width: 28, right: 4, top: -16, transform: 'rotate(14deg)', transformOrigin: '50% 80%' }}
                  />
                  تأكيد الطلب
                </button>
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
