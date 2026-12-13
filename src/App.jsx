import { Home } from "lucide-react"
import Dashboard from "./components/Dashboard/Dashboard"
import { Routes, Route } from "react-router"
import LandingPage from "./pages/LandingPage/landingPage"
import LandingNav from "./pages/LandingPage/sections/LandingNav/landingNav"


function Main(){
  return(
   <>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
   </>
  )
}
export default Main