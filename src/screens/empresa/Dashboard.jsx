import { useState } from 'react'
import { dashboardData, empresa, campanas, getOng } from '../../data/mockData'
import { TrendingUp, TrendingDown, Users, Clock, Leaf, RefreshCw, Globe, DollarSign } from 'lucide-react'

const { kpis, variaciones, serieMensual, odsImpacto, tiposActividad, topEmpleados, periodo } = dashboardData

// ── helpers ──────────────────────────────────────────────────────────────────
function Var({ val }) {
  const up = val >= 0
  const Icon = up ? TrendingUp : TrendingDown
  return (
    <span className={`flex items-center gap-0.5 text-[11px] font-medium ${up ? 'text-emerald-600' : 'text-red-500'}`}>
      <Icon size={11} /> {up ? '+' : ''}{val}% vs Q1
    </span>
  )
}

// ── Donut SVG puro ────────────────────────────────────────────────────────────
function Donut({ data, size = 120, stroke = 22 }) {
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  let offset = 0
  const cx = size / 2, cy = size / 2
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      {data.map(({ pct, color }, i) => {
        const dash = (pct / 100) * circ
        const gap = circ - dash
        const el = (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
          />
        )
        offset += dash
        return el
      })}
    </svg>
  )
}

// ── Trend polyline sobre las barras ───────────────────────────────────────────
function TrendLine({ data, max, w, h }) {
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (w - 24) + 12
    const y = h - (d.participacion / max) * (h - 8) - 4
    return `${x},${y}`
  })
  return (
    <svg className="absolute inset-0 pointer-events-none" width="100%" height={h} preserveAspectRatio="none">
      <polyline
        points={pts.join(' ')}
        fill="none"
        stroke="#0F6E56"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
        strokeDasharray="4 3"
      />
      {data.map((d, i) => {
        const x = (i / (data.length - 1)) * (w - 24) + 12
        const y = h - (d.participacion / max) * (h - 8) - 4
        return <circle key={i} cx={x} cy={y} r="3" fill="#0F6E56" />
      })}
    </svg>
  )
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function Dashboard() {
  const [metrica, setMetrica] = useState('participacion') // 'participacion' | 'horas'
  const maxBar = Math.max(...serieMensual.map(d => d[metrica]))
  const maxOds = Math.max(...odsImpacto.map(d => d.horas))
  const campanasActivas = campanas.filter(c => c.estado === 'activa')

  return (
    <div className="space-y-5 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-stone-900">Dashboard de impacto</h1>
          <p className="text-sm text-stone-500">{empresa.nombre} · {periodo}</p>
        </div>
        <span className="rounded-full border border-tam-200 bg-tam-50 px-3 py-1 text-xs font-medium text-tam-700">
          Plan {empresa.plan}
        </span>
      </div>

      {/* KPI Cards — 6 en dos filas */}
      <div className="grid grid-cols-3 gap-3">
        <KpiCard
          icon={Users} color="blue"
          label="Empleados participando"
          value={`${kpis.empleadosActivos} / ${kpis.empleadosTotales}`}
          sub={<Var val={variaciones.participacion} />}
          detail={`${kpis.participacion}% de participación`}
        />
        <KpiCard
          icon={Clock} color="tam"
          label="Horas de voluntariado"
          value={kpis.horasVoluntariado.toLocaleString('es-AR')}
          sub={<Var val={variaciones.horasVoluntariado} />}
          detail="Horas acumuladas en el trimestre"
        />
        <KpiCard
          icon={Leaf} color="green"
          label="CO₂ compensado"
          value={`${kpis.co2Compensado} t`}
          sub={<Var val={variaciones.co2Compensado} />}
          detail="Toneladas equivalentes"
        />
        <KpiCard
          icon={RefreshCw} color="purple"
          label="Tasa de retención"
          value={`${kpis.retencion}%`}
          sub={<Var val={variaciones.retencion} />}
          detail="Empleados que repitieron actividad"
        />
        <KpiCard
          icon={Globe} color="amber"
          label="ODS impactados"
          value={kpis.odsImpactados}
          sub={<span className="text-[11px] text-stone-400">de 17 ODS totales</span>}
          detail="Objetivos de Desarrollo Sostenible"
        />
        <KpiCard
          icon={DollarSign} color="pink"
          label="Inversión social"
          value={`USD ${kpis.inversionSocial.toLocaleString('es-AR')}`}
          sub={<span className="text-[11px] text-stone-400">este trimestre</span>}
          detail="Valor total del programa"
        />
      </div>

      {/* Fila 2: Barras + Donut */}
      <div className="grid grid-cols-5 gap-4">

        {/* Barras mensuales */}
        <div className="col-span-3 rounded-2xl border border-sand-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-stone-800">Evolución mensual</p>
            <div className="flex rounded-lg border border-sand-200 overflow-hidden text-xs">
              {[
                { val: 'participacion', label: 'Participación %' },
                { val: 'horas', label: 'Horas' },
              ].map(({ val, label }) => (
                <button
                  key={val}
                  onClick={() => setMetrica(val)}
                  className={`px-3 py-1.5 font-medium transition ${metrica === val ? 'bg-tam-600 text-white' : 'text-stone-500 hover:bg-sand-50'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="relative flex h-44 items-end gap-2" id="bar-container">
            {serieMensual.map((d, i) => {
              const h = Math.round((d[metrica] / maxBar) * 100)
              return (
                <div key={i} className="group flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[10px] font-medium text-stone-400 opacity-0 group-hover:opacity-100 transition">
                    {metrica === 'participacion' ? `${d[metrica]}%` : `${d[metrica]}h`}
                  </span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-lg transition-all duration-500"
                      style={{
                        height: `${h}%`,
                        background: `linear-gradient(to top, #0F6E56, #34C491)`,
                        opacity: 0.85,
                      }}
                    />
                  </div>
                  <span className="text-[11px] text-stone-400">{d.mes}</span>
                </div>
              )
            })}
            <TrendLine data={serieMensual} max={maxBar} w={400} h={176} />
          </div>
        </div>

        {/* Donut tipo actividad */}
        <div className="col-span-2 rounded-2xl border border-sand-200 bg-white p-5">
          <p className="mb-4 text-sm font-semibold text-stone-800">Tipo de actividad</p>
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Donut data={tiposActividad} size={130} stroke={24} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-display text-xl font-bold text-stone-900">3</p>
                <p className="text-[10px] text-stone-400">campañas</p>
              </div>
            </div>
            <div className="w-full space-y-2">
              {tiposActividad.map((t) => (
                <div key={t.tipo} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} />
                    <span className="text-xs text-stone-600">{t.tipo}</span>
                  </div>
                  <span className="text-xs font-semibold text-stone-800">{t.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fila 3: ODS + Top empleados */}
      <div className="grid grid-cols-5 gap-4">

        {/* ODS barras horizontales */}
        <div className="col-span-3 rounded-2xl border border-sand-200 bg-white p-5">
          <p className="mb-4 text-sm font-semibold text-stone-800">Impacto por ODS · horas acumuladas</p>
          <div className="space-y-3.5">
            {odsImpacto.map((o) => (
              <div key={o.ods}>
                <div className="mb-1 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="flex h-5 w-5 items-center justify-center rounded text-[10px] font-bold text-white"
                      style={{ background: o.color }}
                    >
                      {o.ods}
                    </span>
                    <span className="text-xs text-stone-700">{o.nombre}</span>
                  </div>
                  <span className="text-xs font-semibold text-stone-600">{o.horas}h</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-sand-100">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${(o.horas / maxOds) * 100}%`, background: o.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top empleados */}
        <div className="col-span-2 rounded-2xl border border-sand-200 bg-white p-5">
          <p className="mb-4 text-sm font-semibold text-stone-800">Top colaboradores</p>
          <div className="space-y-3">
            {topEmpleados.map((e, i) => (
              <div key={e.nombre} className="flex items-center gap-3">
                <span className="w-4 text-center text-xs font-bold text-stone-300">
                  {i + 1}
                </span>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tam-100 text-xs font-bold text-tam-700">
                  {e.iniciales}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-xs font-medium text-stone-800">{e.nombre}</p>
                  <p className="text-[10px] text-stone-400">{e.horas}h · {e.campanas} campaña{e.campanas > 1 ? 's' : ''}</p>
                </div>
                <span className="shrink-0 rounded-full bg-tam-50 px-2 py-0.5 text-[10px] font-semibold text-tam-700">
                  {e.coins.toLocaleString('es-AR')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fila 4: Campañas activas */}
      <div className="rounded-2xl border border-sand-200 bg-white p-5">
        <p className="mb-4 text-sm font-semibold text-stone-800">Campañas activas</p>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-sand-100 text-left text-stone-400">
              <th className="pb-2 font-medium">Campaña</th>
              <th className="pb-2 font-medium">ONG</th>
              <th className="pb-2 font-medium">Inscriptos</th>
              <th className="pb-2 font-medium">Horas</th>
              <th className="pb-2 font-medium">Progreso cupos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sand-50">
            {campanasActivas.map((c) => {
              const ong = getOng(c.ongId)
              const pct = Math.round((c.inscriptos / c.cuposTotales) * 100)
              return (
                <tr key={c.id} className="text-stone-700">
                  <td className="py-2.5 font-medium">{c.titulo}</td>
                  <td className="py-2.5 text-stone-500">{ong.nombre}</td>
                  <td className="py-2.5">{c.inscriptos} / {c.cuposTotales}</td>
                  <td className="py-2.5">{c.horasAcumuladas}h</td>
                  <td className="py-2.5 w-36">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-sand-100 overflow-hidden">
                        <div className="h-full rounded-full bg-tam-500" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-[10px] font-medium text-stone-500">{pct}%</span>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── KpiCard ───────────────────────────────────────────────────────────────────
function KpiCard({ icon: Icon, color, label, value, sub, detail }) {
  const colors = {
    blue:   { bg: 'bg-blue-50',   icon: 'text-blue-500',   border: 'border-blue-100' },
    tam:    { bg: 'bg-tam-50',    icon: 'text-tam-600',    border: 'border-tam-100' },
    green:  { bg: 'bg-emerald-50',icon: 'text-emerald-600',border: 'border-emerald-100' },
    purple: { bg: 'bg-violet-50', icon: 'text-violet-500', border: 'border-violet-100' },
    amber:  { bg: 'bg-amber-50',  icon: 'text-amber-500',  border: 'border-amber-100' },
    pink:   { bg: 'bg-pink-50',   icon: 'text-pink-500',   border: 'border-pink-100' },
  }
  const c = colors[color]
  return (
    <div className={`rounded-xl border ${c.border} ${c.bg} p-4`}>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs text-stone-500">{label}</p>
        <Icon size={16} className={c.icon} />
      </div>
      <p className="font-display text-2xl font-bold text-stone-900 leading-tight">{value}</p>
      <div className="mt-1 flex items-center justify-between">
        {sub}
      </div>
      <p className="mt-1 text-[10px] text-stone-400">{detail}</p>
    </div>
  )
}
