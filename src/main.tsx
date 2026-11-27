import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Home from './components/pages/home/Home.tsx'
import { BrowserRouter, Routes, Route } from 'react-router'
import Calendar from './components/pages/calendar/Calendar.tsx'
import Drivers from './components/pages/drivers/Drivers.tsx'
import Standings from './components/pages/standings/Standings.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<Home />} />
          <Route path='calendar' element={<Calendar />} />
          <Route path='drivers' element={<Drivers />} />
          <Route path='standings' element={<Standings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
