import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PrimaryButton } from '../../components/ui'

const config = {
  colaborador: {
    titulo: 'Acceso colaboradores',
    sub: 'Ingresá con tu correo corporativo',
    placeholder: 'nombre@empresa.com',
    destino: '/colaborador',
  },
  empresa: {
    titulo: 'Acceso empresas',
    sub: 'Panel de gestión del programa',
    placeholder: 'admin@empresa.com',
    destino: '/empresa',
  },
  ong: {
    titulo: 'Acceso ONGs',
    sub: 'Tu organización verificada',
    placeholder: 'contacto@ong.org',
    destino: '/ong',
  },
}

export default function Login() {
  const { rol } = useParams()
  const navigate = useNavigate()
  const c = config[rol] ?? config.colaborador

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-3xl border border-sand-200 bg-white p-7">
        <button
          onClick={() => navigate('/')}
          className="mb-5 flex items-center gap-1 text-xs text-stone-400 hover:text-stone-600"
        >
          <ArrowLeft size={14} /> Volver
        </button>

        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-tam-600 font-display text-lg font-bold text-tam-50">
          T
        </div>
        <h1 className="font-display text-xl font-semibold text-stone-900">{c.titulo}</h1>
        <p className="mb-6 text-sm text-stone-500">{c.sub}</p>

        <input className="login-input mb-3" placeholder={c.placeholder} />
        <input className="login-input mb-5" type="password" placeholder="Contraseña" />

        <PrimaryButton onClick={() => navigate(c.destino)}>Entrar</PrimaryButton>

        <p className="mt-4 text-center text-xs text-stone-400">
          Demo · cualquier dato te deja entrar
        </p>
      </div>

      <style>{`.login-input{width:100%;height:42px;border:0.5px solid #E4E0D2;border-radius:12px;padding:0 14px;font-size:14px;background:#F7F4EC;outline:none}.login-input:focus{border-color:#1D9E75;background:#fff}`}</style>
    </div>
  )
}
