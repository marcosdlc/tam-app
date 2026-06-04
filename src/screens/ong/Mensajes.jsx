import { useState } from 'react'
import { mensajes } from '../../data/mockData'
import { ScreenHeader } from '../../components/ui'
import { Send, ArrowLeft } from 'lucide-react'

export default function MensajesOng() {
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
        { de: 'ong', texto: texto.trim(), hora: 'Ahora' },
      ],
    }))
    setTexto('')
  }

  if (hilo) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-5 pt-5 pb-3 border-b border-sand-200">
          <button onClick={() => setHiloActivo(null)} className="flex items-center gap-1.5 text-xs text-tam-600 mb-2">
            <ArrowLeft size={14} /> Volver
          </button>
          <p className="font-semibold text-stone-900 text-sm">{hilo.empresa}</p>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-2">
          {mensajesHilo.map((m, i) => (
            <div key={i} className={`flex ${m.de === 'ong' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                  m.de === 'ong'
                    ? 'bg-tam-600 text-white rounded-br-sm'
                    : 'bg-sand-100 text-stone-800 rounded-bl-sm'
                }`}
              >
                {m.texto}
                <span className={`block text-[10px] mt-0.5 ${m.de === 'ong' ? 'text-tam-200' : 'text-stone-400'}`}>
                  {m.hora}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="px-4 pb-4 pt-2 border-t border-sand-200 flex gap-2">
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && enviar()}
            placeholder="Escribí un mensaje..."
            className="flex-1 rounded-xl border border-sand-200 px-3 py-2 text-xs outline-none focus:border-tam-400"
          />
          <button
            onClick={enviar}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-tam-600 text-white"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <ScreenHeader title="Mensajes" subtitle="Conversaciones con empresas" />
      <div className="space-y-2 px-5">
        {hilos.map((h) => (
          <button
            key={h.id}
            onClick={() => setHiloActivo(h.id)}
            className="w-full flex items-center gap-3 rounded-xl border border-sand-200 bg-white px-4 py-3 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-tam-100 text-xs font-bold text-tam-700 shrink-0">
              {h.empresa.slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-stone-900">{h.empresa}</p>
              <p className="text-xs text-stone-500 truncate">{h.preview}</p>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <span className="text-[10px] text-stone-400">{h.hora}</span>
              {h.noLeidos > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-tam-600 text-[10px] font-bold text-white">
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
