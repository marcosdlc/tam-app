import { Outlet } from 'react-router-dom'
import { ShieldCheck, FolderPlus, Inbox, BarChart3, MessageCircle } from 'lucide-react'
import { PhoneFrame, TabBar } from '../../components/ui'

const tabs = [
  { to: '', icon: ShieldCheck, label: 'Perfil' },
  { to: '/publicar', icon: FolderPlus, label: 'Publicar' },
  { to: '/solicitudes', icon: Inbox, label: 'Solicitudes' },
  { to: '/mensajes', icon: MessageCircle, label: 'Mensajes' },
  { to: '/impacto', icon: BarChart3, label: 'Impacto' },
]

export default function OngLayout() {
  return (
    <PhoneFrame>
      <div className="flex min-h-full flex-col">
        <div className="flex-1 pb-2">
          <Outlet />
        </div>
        <TabBar items={tabs} basePath="/ong" />
      </div>
    </PhoneFrame>
  )
}
