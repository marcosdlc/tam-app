import { useState } from 'react'
import { mensajes } from '../../data/mockData'
import { Send, ArrowLeft } from 'lucide-react'

export default function MensajesEmpresa() {
  const [hilos] = useState(mensajes)
  const [hiloActivo, setHiloActivo] = useState(null)
  const [texto, setTexto] = useState('')
  const [respuestas, setRespuestas] = useState({})

  const hilo = hiloActivo ? hilos.find((h) => h.id === hiloActivo) : null
  const mensajesHilo = hilo
    ? [...hilo.hilo, ...(respuestas[hiloActivo] || [])]
    : []

  const enviar = () => {
    if (!texto.trim()) return
    setRespuestas((prev) => ({
      ...prev,
      [hiloActivo]: [
        ...(prev[hiloActivo] || []),
        { de: 'empresa', texto: texto.trim(), hora: 'Ahora' },
      ],
    }))
    setTexto('')
  }

  if (hilo) {
    return (
      <div className="flex flex-col h-full">
        <div className="pb-4 border-b border-sand-200 mb-4">
          <button onClick={() => setHiloActivo(null)} className="flex items-center gap-1.5 text-xs text-tam-600 mb-3">
            <ArrowLeft size={14} /> Volver a mensajes
          </button>
          <h2 className="text-lg font-semibold text-stone-900">{hilo.empresa}</h2>
          <p className="text-sm text-stone-500">ONG · Conversación directa</p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 mb-4">
          {mensajesHilo.map((m, i) => (
            <div key={i} className={`flex ${m.de === 'empresa' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[60%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.de === 'empresa'
                    ? 'bg-tam-600 text-white rounded-br-sm'
                    : 'bg-sand-100 text-stone-800 rounded-bl-sm'
                }`}
              >
                {m.texto}
                <span className={`block text-xs mt-1 ${m.de === 'empresa' ? 'text-tam-200' : 'text-stone-400'}`}>
                  {m.hora}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 border-t border-sand-200 pt-4">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && enviar()}
            placeholder="Escribí un mensaje a la ONG..."
            className="flex-1 rounded-xl border border-sand-200 px-4 py-2.5 text-sm outline-none focus:border-tam-400"
          />
          <button
            onClick={enviar}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-tam-600 text-white hover:bg-tam-700 transition"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    )
  }

  const totalNoLeidos = hilos.reduce((acc, h) => acc + h.noLeidos, 0)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-stone-900">Mensajes</h1>
        <p className="text-sm text-stone-500">Conversaciones con ONGs aliadas</p>
      </div>

      <div className="space-y-2 max-w-xl">
        {hilos.map((h) => (
          <button
            key={h.id}
            onClick={() => setHiloActivo(h.id)}
            className="w-full flex items-center gap-4 rounded-xl border border-sand-200 bg-white px-5 py-4 text-left hover:border-tam-200 hover:bg-tam-50 transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tam-100 text-sm font-bold text-tam-700 shrink-0">
              {h.empresa.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-stone-900">{h.empresa}</p>
              <p className="text-xs text-stone-500 truncate mt-0.5">{h.preview}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <span className="text-xs text-stone-400">{h.hora}</span>
              {h.noLeidos > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-tam-600 text-[10px] font-bold text-white">
                  {h.noLeidos}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
