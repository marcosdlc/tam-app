import { Outlet } from 'react-router-dom'
import { Home, Search, Award, User } from 'lucide-react'
import { PhoneFrame, TabBar } from '../../components/ui'

const tabs = [
  { to: '', icon: Home, label: 'Inicio' },
  { to: '/explorar', icon: Search, label: 'Explorar' },
  { to: '/puntos', icon: Award, label: 'Puntos' },
  { to: '/perfil', icon: User, label: 'Perfil' },
]

export default function ColaboradorLayout() {
  return (
    <PhoneFrame>
      <div className="flex min-h-full flex-col">
        <div className="flex-1 pb-2">
          <Outlet />
        </div>
        <TabBar items={tabs} basePath="/colaborador" />
      </div>
    </PhoneFrame>
  )
}
