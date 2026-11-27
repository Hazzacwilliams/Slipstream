import { Outlet } from "react-router"

import AppFooter from "./components/pages/headersnfooters/AppFooter"
import AppHeader from "./components/pages/headersnfooters/AppHeader"

function App() {

  return (
    <div className="bg-neutral-950 min-h-screen text-neutral-100">
      <AppHeader />
      <Outlet />
      <AppFooter />
    </div>
    
  )
}

export default App
