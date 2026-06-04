import { Routes, Route } from 'react-router-dom'

// shared
import Landing from './screens/shared/Landing'
import Login from './screens/shared/Login'

// colaborador
import ColaboradorLayout from './screens/colaborador/ColaboradorLayout'
import Home from './screens/colaborador/Home'
import Explorar from './screens/colaborador/Explorar'
import DetalleCampana from './screens/colaborador/DetalleCampana'
import Puntos from './screens/colaborador/Puntos'
import Perfil from './screens/colaborador/Perfil'

// empresa
import EmpresaLayout from './screens/empresa/EmpresaLayout'
import Dashboard from './screens/empresa/Dashboard'
import NuevaCampana from './screens/empresa/NuevaCampana'
import Seguimiento from './screens/empresa/Seguimiento'
import Reportes from './screens/empresa/Reportes'
import Gestion from './screens/empresa/Gestion'
import MensajesEmpresa from './screens/empresa/MensajesEmpresa'
import ObjetivosEmpleado from './screens/empresa/ObjetivosEmpleado'

// ong
import OngLayout from './screens/ong/OngLayout'
import PerfilOng from './screens/ong/PerfilOng'
import PublicarProyecto from './screens/ong/PublicarProyecto'
import Solicitudes from './screens/ong/Solicitudes'
import Impacto from './screens/ong/Impacto'
import MensajesOng from './screens/ong/Mensajes'

// Centra una app móvil sobre fondo
function MobileStage({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sand-100 py-8">
      {children}
    </div>
  )
}

// Centra el panel web de empresa
function DesktopStage({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sand-100 py-8">
      {children}
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login/:rol" element={<Login />} />

      {/* App colaboradores (móvil) */}
      <Route
        path="/colaborador"
        element={
          <MobileStage>
            <ColaboradorLayout />
          </MobileStage>
        }
      >
        <Route index element={<Home />} />
        <Route path="explorar" element={<Explorar />} />
        <Route path="campana/:id" element={<DetalleCampana />} />
        <Route path="puntos" element={<Puntos />} />
        <Route path="perfil" element={<Perfil />} />
      </Route>

      {/* Panel empresas (web) */}
      <Route
        path="/empresa"
        element={
          <DesktopStage>
            <EmpresaLayout />
          </DesktopStage>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="campana" element={<NuevaCampana />} />
        <Route path="seguimiento" element={<Seguimiento />} />
        <Route path="reportes" element={<Reportes />} />
        <Route path="gestion" element={<Gestion />} />
        <Route path="objetivos" element={<ObjetivosEmpleado />} />
        <Route path="mensajes" element={<MensajesEmpresa />} />
      </Route>

      {/* App ONGs (móvil) */}
      <Route
        path="/ong"
        element={
          <MobileStage>
            <OngLayout />
          </MobileStage>
        }
      >
        <Route index element={<PerfilOng />} />
        <Route path="publicar" element={<PublicarProyecto />} />
        <Route path="solicitudes" element={<Solicitudes />} />
        <Route path="mensajes" element={<MensajesOng />} />
        <Route path="impacto" element={<Impacto />} />
      </Route>
    </Routes>
  )
}
