

import { Routes, Route, Navigate } from 'react-router-dom'
import LandingMain from './features/landing/landingmain'
import Booking from './features/booking/Booking'
import AppPage from './features/app/App'
import Terms from './features/terms/Terms'
import Privacy from './features/privacy/Privacy'
import DriverApply from './features/drive/DriverApply'
import ServicesPage from './features/services/ServicesPage'
import AirportTransfer from './features/airports/AirportTransfer'
import { airports } from './features/airports/airports'

const App = () => {
  return (
    
      <Routes>
        
        <Route path="/" element= {<LandingMain />}/>
        <Route path="/booking" element={<Booking />} />
        <Route path="/app" element={<AppPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services.html" element={<Navigate to="/services" replace />} />
        {airports.map((airport) => (
          <Route key={airport.slug} path={`/${airport.slug}`} element={<AirportTransfer airport={airport} />} />
        ))}
        {airports.map((airport) => (
          <Route key={`${airport.slug}.html`} path={`/${airport.slug}.html`} element={<Navigate to={`/${airport.slug}`} replace />} />
        ))}
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/drive/apply" element={<DriverApply />} />
      </Routes>
  
  )
}

export default App
