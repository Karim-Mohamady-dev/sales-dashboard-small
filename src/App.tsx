import { useEffect, useMemo, useState } from 'react'
import {
  ArrowClockwise,
  Basket,
  CalendarBlank,
  CheckCircle,
  CurrencyGbp,
  GlobeHemisphereWest,
  Leaf,
  Package,
  ShoppingBag,
  Sparkle,
  TrendUp,
  Warning,
} from '@phosphor-icons/react'
import { detectLang, useDict, type Lang } from './i18n'
import { LOW_STOCK, MONTH_ORDERS, WEEK_ORDERS } from './data/orders'

const LANG_KEY = 'sales-dash-small-lang'
const REORDER_KEY = 'sales-dash-small-reorders'

const GREEN = '#2e6b3f'
const GREEN_SOFT = '#e9f2ea'
const TERRA = '#c2703d'

function loadReorders(): string[] {
  try {
    const raw = localStorage.getItem(REORDER_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

type Range = 'week' | 'month'

const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const
const WEEK_DATES = [
  '2026-11-23',
  '2026-11-24',
  '2026-11-25',
  '2026-11-26',
  '2026-11-27',
  '2026-11-28',
  '2026-11-29',
]
const MONTH_WEEKS: { key: string; from: string; to: string }[] = [
  { key: 'week1', from: '2026-11-02', to: '2026-11-08' },
  { key: 'week2', from: '2026-11-09', to: '2026-11-15' },
  { key: 'week3', from: '2026-11-16', to: '2026-11-22' },
  { key: 'week4', from: '2026-11-23', to: '2026-11-29' },
]

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)

  const [range, setRange] = useState<Range>('week')
  const [reordered, setReordered] = useState<string[]>(loadReorders)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      // storage unavailable
    }
  }, [lang])

  const orders = useMemo(() => (range === 'week' ? WEEK_ORDERS : MONTH_ORDERS), [range])

  const fmt = (n: number) =>
    new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits: 0,
    }).format(n)

  const fmtDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(new Date(`${iso}T12:00:00`))

  // ---- Live-computed figures (nothing headline is hard-coded) ----
  const totalSales = useMemo(() => orders.reduce((s, o) => s + o.amount, 0), [orders])
  const orderCount = orders.length
  const avgOrder = Math.round(totalSales / orderCount)

  // Chart data: 7 daily bars in week view, 4 weekly bars in month view
  const chartData = useMemo(() => {
    if (range === 'week') {
      return WEEK_DATES.map((date, i) => ({
        label: t(`chart.${DAY_KEYS[i]}`),
        total: orders.filter((o) => o.date === date).reduce((s, o) => s + o.amount, 0),
      }))
    }
    return MONTH_WEEKS.map((w) => ({
      label: t(`chart.${w.key}`),
      total: orders
        .filter((o) => o.date >= w.from && o.date <= w.to)
        .reduce((s, o) => s + o.amount, 0),
    }))
  }, [orders, range, t])

  const chartMax = Math.max(...chartData.map((d) => d.total), 1)
  const bestBar = chartData.reduce((best, d) => (d.total > best.total ? d : best), chartData[0])

  // Best sellers ranked by revenue
  const bestSellers = useMemo(() => {
    const map = new Map<string, { revenue: number; count: number }>()
    for (const o of orders) {
      const cur = map.get(o.product) ?? { revenue: 0, count: 0 }
      cur.revenue += o.amount
      cur.count += 1
      map.set(o.product, cur)
    }
    return [...map.entries()]
      .map(([name, v]) => ({ name, ...v }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5)
  }, [orders])
  const bestMax = bestSellers[0]?.revenue ?? 1

  const recentSales = useMemo(
    () => [...orders].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)),
    [orders],
  )

  const reorder = (product: string) => {
    setReordered((prev) => {
      if (prev.includes(product)) return prev
      const next = [...prev, product]
      try {
        localStorage.setItem(REORDER_KEY, JSON.stringify(next))
      } catch {
        // storage unavailable — status still updates for this session
      }
      return next
    })
  }

  const resetDemo = () => {
    try {
      localStorage.removeItem(REORDER_KEY)
    } catch {
      // ignore
    }
    setReordered([])
    setRange('week')
  }

  const card = 'rounded-2xl border border-stone-200 bg-white p-5 shadow-sm'

  return (
    <div className="min-h-screen bg-[#faf7f0] font-sans text-stone-800">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {/* Top bar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
              style={{ backgroundColor: GREEN }}
            >
              <Leaf size={24} weight="fill" />
            </span>
            <div>
              <p className="text-lg font-extrabold leading-none tracking-tight">
                {t('app.name')}
              </p>
              <p className="mt-1 text-xs text-stone-500">{t('app.tagline')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetDemo}
              className="flex h-10 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 text-sm font-semibold text-stone-700 transition hover:border-stone-400"
            >
              <ArrowClockwise size={17} />
              {t('actions.reset')}
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex h-10 items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 text-sm font-semibold text-stone-700 transition hover:border-stone-400"
            >
              <GlobeHemisphereWest size={17} />
              {lang === 'en' ? 'عربي' : 'English'}
            </button>
          </div>
        </header>

        {/* Hero: headline total + Week / Month toggle */}
        <section
          className="mt-6 rounded-3xl p-6 text-white shadow-sm sm:p-7"
          style={{ backgroundColor: GREEN }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-100">
                <Sparkle size={16} weight="fill" />
                {t('header.greeting')}
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                {range === 'week' ? t('header.title') : t('header.titleMonth')}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-emerald-100">
                <CalendarBlank size={15} />
                {range === 'week' ? t('header.subtitleWeek') : t('header.subtitleMonth')}
              </p>
            </div>
            <div
              className="flex rounded-full bg-black/15 p-1"
              role="group"
              aria-label="Time range"
            >
              {(['week', 'month'] as Range[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  aria-pressed={range === r}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    range === r ? 'bg-white text-stone-900 shadow-sm' : 'text-emerald-100 hover:text-white'
                  }`}
                >
                  {t(`range.${r}`)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-100">
                <CurrencyGbp size={14} weight="bold" />
                {t('stats.totalSales')}
              </p>
              <p className="mt-2 text-5xl font-extrabold leading-none sm:text-6xl">
                {fmt(totalSales)}
              </p>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 pb-1">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-100">
                  <ShoppingBag size={14} />
                  {t('stats.orders')}
                </p>
                <p className="mt-1 text-xl font-extrabold leading-none">{orderCount}</p>
                <p className="mt-1 text-xs text-emerald-100">
                  {orderCount} {t('stats.ordersSuffix')}
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-100">
                  <Basket size={14} />
                  {t('stats.avgOrder')}
                </p>
                <p className="mt-1 text-xl font-extrabold leading-none">{fmt(avgOrder)}</p>
                <p className="mt-1 text-xs text-emerald-100">{t('stats.avgOrderSub')}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-100">
                  <TrendUp size={14} weight="bold" />
                  {t('stats.bestDay')}
                </p>
                <p className="mt-1 text-xl font-extrabold leading-none">{bestBar.label}</p>
                <p className="mt-1 text-xs text-emerald-100">
                  {fmt(bestBar.total)} · {t('stats.bestDaySub')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Daily sales chart */}
        <section className={`${card} mt-5`}>
          <h2 className="text-base font-bold">{t('chart.title')}</h2>
          <p className="mt-0.5 text-xs text-stone-500">{t('chart.subtitle')}</p>
          <svg
            viewBox="0 0 600 230"
            className="mt-5 w-full"
            role="img"
            aria-label={t('chart.title')}
          >
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <line
                key={f}
                x1="0"
                x2="600"
                y1={195 - f * 170}
                y2={195 - f * 170}
                stroke="#e7e5e4"
                strokeWidth="1"
              />
            ))}
            {chartData.map((d, i) => {
              const n = chartData.length
              const slot = 600 / n
              const barW = Math.min(52, slot * 0.55)
              const x = slot * i + (slot - barW) / 2
              const h = (d.total / chartMax) * 170
              const y = 195 - h
              const isBest = d === bestBar
              return (
                <g key={d.label}>
                  <rect
                    x={x}
                    y={y}
                    width={barW}
                    height={Math.max(h, 2)}
                    rx="8"
                    fill={isBest ? TERRA : GREEN}
                  >
                    <title>{`${d.label}: ${fmt(d.total)}`}</title>
                  </rect>
                  <text
                    x={x + barW / 2}
                    y={y - 7}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill="#44403c"
                  >
                    {fmt(d.total)}
                  </text>
                  <text
                    x={x + barW / 2}
                    y={217}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight={isBest ? '700' : '400'}
                    fill={isBest ? TERRA : '#78716c'}
                  >
                    {d.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </section>

        {/* Best sellers + low stock */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className={card}>
            <h2 className="text-base font-bold">{t('best.title')}</h2>
            <p className="mt-0.5 text-xs text-stone-500">{t('best.subtitle')}</p>
            <ol className="mt-4 space-y-3.5">
              {bestSellers.map((p, i) => (
                <li key={p.name} className="flex items-center gap-3">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                    style={{ backgroundColor: i === 0 ? TERRA : GREEN }}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-semibold">{p.name}</span>
                      <span className="shrink-0 text-sm font-bold">{fmt(p.revenue)}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-100">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.round((p.revenue / bestMax) * 100)}%`,
                          backgroundColor: GREEN,
                        }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-stone-500">
                      {p.count} {t('best.orders')}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={card}>
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Warning size={18} weight="fill" style={{ color: TERRA }} />
              {t('stock.title')}
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">{t('stock.subtitle')}</p>
            <ul className="mt-4 space-y-2.5">
              {LOW_STOCK.map((item) => {
                const done = reordered.includes(item.product)
                return (
                  <li
                    key={item.product}
                    className="flex items-center gap-3 rounded-xl bg-[#faf7f0] px-3.5 py-2.5"
                  >
                    <Package size={18} className="shrink-0 text-stone-500" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {item.product}
                      </span>
                      <span className="text-xs font-semibold" style={{ color: TERRA }}>
                        {item.left} {t('stock.left')}
                      </span>
                    </span>
                    {done ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
                        <CheckCircle size={14} weight="fill" />
                        {t('stock.reordered')}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => reorder(item.product)}
                        className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold text-white transition hover:opacity-90"
                        style={{ backgroundColor: GREEN }}
                      >
                        {t('stock.reorder')}
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        </div>

        {/* Recent sales */}
        <section className={`${card} mt-5`}>
          <h2 className="text-base font-bold">{t('sales.title')}</h2>
          <p className="mt-0.5 text-xs text-stone-500">{t('sales.subtitle')}</p>
          <ul className="mt-4 divide-y divide-stone-100">
            {recentSales.map((o) => (
              <li key={o.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <span className="w-24 shrink-0 rounded-lg bg-[#faf7f0] px-2 py-1.5 text-center text-xs font-bold text-stone-600">
                  {fmtDate(o.date)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{o.customer}</span>
                  <span className="block truncate text-xs text-stone-500">{o.product}</span>
                </span>
                <span className="shrink-0 text-sm font-bold">{fmt(o.amount)}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-10 border-t border-stone-200 pt-5 pb-2 text-center">
          <p className="text-xs text-stone-500">{t('footer.demo')}</p>
          <p className="mt-1 text-xs text-stone-400">{t('footer.madeWith')}</p>
        </footer>
      </div>
    </div>
  )
}
