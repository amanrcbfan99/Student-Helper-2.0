import Dashboard from "./pages/Dashboard/Dashboard"
import { Routes, Route } from "react-router-dom"
import LandingPage from "./pages/LandingPage/LandingPage"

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