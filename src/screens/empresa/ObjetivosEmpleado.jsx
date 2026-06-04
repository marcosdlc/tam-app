import { useState } from 'react'
import { objetivosEmpresa } from '../../data/mockData'
import { Clock, Gift, Users, Plus, ChevronDown, ChevronUp } from 'lucide-react'

const NIVELES = [
  { val: 'obligatorio', label: 'Obligatorio', color: 'bg-red-50 text-red-700' },
  { val: 'recomendado', label: 'Recomendado', color: 'bg-amber-50 text-amber-700' },
  { val: 'opcional',    label: 'Opcional',    color: 'bg-sand-100 text-stone-600' },
]

const INCENTIVOS = ['Día libre solidario', 'Bono económico', 'Merch sustentable', 'Reconocimiento público']

const nivelColor = (v) => NIVELES.find((n) => n.val === v)?.color ?? ''
const nivelLabel = (v) => NIVELES.find((n) => n.val === v)?.label ?? v

export default function ObjetivosEmpleado() {
  const [objetivos, setObjetivos] = useState(objetivosEmpresa)
  const [expandido, setExpandido] = useState(null)
  const [creando, setCreando] = useState(false)
  const [form, setForm] = useState(formVacio())

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }))
  const setInc = (k, v) => setForm((p) => ({ ...p, incentivo: { ...p.incentivo, [k]: v } }))

  const guardar = () => {
    if (!form.titulo) return
    setObjetivos((p) => [...p, { ...form, id: `obj-${Date.now()}` }])
    setCreando(false)
    setForm(formVacio())
  }

  return (
    <div>
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-stone-900">Objetivos del trabajador</h1>
          <p className="text-sm text-stone-500">Condiciones de participación e incentivos</p>
        </div>
        <button
          onClick={() => setCreando(true)}
          className="flex items-center gap-1.5 rounded-lg bg-tam-600 px-3 py-2 text-sm font-medium text-white hover:bg-tam-700 transition"
        >
          <Plus size={15} /> Nuevo
        </button>
      </div>

      <div className="space-y-3 max-w-xl">
        {objetivos.map((obj) => {
          const abierto = expandido === obj.id
          return (
            <div key={obj.id} className="rounded-xl border border-sand-200 bg-white">
              <button
                onClick={() => setExpandido(abierto ? null : obj.id)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium text-stone-900">{obj.titulo}</p>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${nivelColor(obj.nivel)}`}>
                    {nivelLabel(obj.nivel)}
                  </span>
                </div>
                {abierto ? <ChevronUp size={16} className="text-stone-400" /> : <ChevronDown size={16} className="text-stone-400" />}
              </button>

              {abierto && (
                <div className="border-t border-sand-100 px-5 py-4 space-y-3">
                  <Fila icon={Clock} label="Horario">
                    {obj.horarioLaboral ? 'Dentro del horario laboral' : 'Fuera del horario laboral'}
                  </Fila>
                  <Fila icon={Users} label="Meta de participación">
                    {obj.metaParticipacion}% de los empleados
                  </Fila>
                  {obj.incentivo?.activo && (
                    <Fila icon={Gift} label="Incentivo" highlight>
                      {obj.incentivo.tipo} · al alcanzar {obj.incentivo.meta.toLocaleString('es-AR')} TAM COINS
                    </Fila>
                  )}
                  {!obj.incentivo?.activo && (
                    <Fila icon={Gift} label="Incentivo">Sin incentivo adicional</Fila>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Modal */}
      {creando && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl overflow-y-auto max-h-[90vh]">
            <h2 className="mb-5 text-base font-semibold text-stone-900">Nuevo objetivo</h2>

            <div className="space-y-5">
              <Field label="Nombre">
                <input
                  value={form.titulo}
                  onChange={(e) => set('titulo', e.target.value)}
                  className="inp"
                  placeholder="Ej. Voluntariado mensual"
                />
              </Field>

              <Field label="¿En horario laboral?">
                <div className="flex rounded-lg border border-sand-200 overflow-hidden">
                  {[
                    { val: true, label: 'Sí' },
                    { val: false, label: 'No' },
                  ].map(({ val, label }) => (
                    <button
                      key={String(val)}
                      onClick={() => set('horarioLaboral', val)}
                      className={`flex-1 py-2 text-xs font-medium transition ${form.horarioLaboral === val ? 'bg-tam-600 text-white' : 'text-stone-500 hover:bg-sand-50'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="Nivel de participación">
                <div className="flex rounded-lg border border-sand-200 overflow-hidden">
                  {NIVELES.map(({ val, label }) => (
                    <button
                      key={val}
                      onClick={() => set('nivel', val)}
                      className={`flex-1 py-2 text-xs font-medium transition ${form.nivel === val ? 'bg-tam-600 text-white' : 'text-stone-500 hover:bg-sand-50'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label={`Meta de participación — ${form.metaParticipacion}% de empleados`}>
                <input
                  type="range" min={10} max={100} step={5}
                  value={form.metaParticipacion}
                  onChange={(e) => set('metaParticipacion', Number(e.target.value))}
                  className="w-full accent-tam-600"
                />
              </Field>

              <Field label="¿Hay incentivo?">
                <div className="flex rounded-lg border border-sand-200 overflow-hidden mb-2">
                  {[
                    { val: true, label: 'Sí, hay premio' },
                    { val: false, label: 'No' },
                  ].map(({ val, label }) => (
                    <button
                      key={String(val)}
                      onClick={() => setInc('activo', val)}
                      className={`flex-1 py-2 text-xs font-medium transition ${form.incentivo.activo === val ? 'bg-tam-600 text-white' : 'text-stone-500 hover:bg-sand-50'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {form.incentivo.activo && (
                  <div className="space-y-2">
                    <select className="inp" value={form.incentivo.tipo} onChange={(e) => setInc('tipo', e.target.value)}>
                      <option value="">Elegir premio...</option>
                      {INCENTIVOS.map((i) => <option key={i} value={i}>{i}</option>)}
                    </select>
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-stone-500 shrink-0">TAM COINS necesarios:</label>
                      <input
                        type="number" min={100} step={50}
                        value={form.incentivo.meta}
                        onChange={(e) => setInc('meta', Number(e.target.value))}
                        className="inp w-28"
                      />
                    </div>
                  </div>
                )}
              </Field>
            </div>

            <div className="mt-6 flex gap-2">
              <button onClick={guardar} disabled={!form.titulo}
                className="flex-1 rounded-lg bg-tam-600 py-2.5 text-sm font-medium text-white disabled:opacity-40">
                Guardar
              </button>
              <button onClick={() => setCreando(false)}
                className="flex-1 rounded-lg border border-sand-200 py-2.5 text-sm font-medium text-stone-600">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`.inp{width:100%;border:1px solid #E4E0D2;border-radius:8px;padding:7px 12px;font-size:13px;outline:none}.inp:focus{border-color:#1D9E75}`}</style>
    </div>
  )
}

function formVacio() {
  return { titulo: '', horarioLaboral: true, nivel: 'recomendado', metaParticipacion: 50, incentivo: { activo: false, tipo: '', meta: 300 } }
}

function Fila({ icon: Icon, label, children, highlight }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon size={14} className={`mt-0.5 shrink-0 ${highlight ? 'text-tam-500' : 'text-stone-400'}`} />
      <div>
        <p className="text-[11px] text-stone-400">{label}</p>
        <p className={`text-sm font-medium ${highlight ? 'text-tam-700' : 'text-stone-700'}`}>{children}</p>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-stone-600">{label}</label>
      {children}
    </div>
  )
}
