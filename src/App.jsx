import { Home } from "lucide-react"
import Dashboard from "./components/Dashboard/Dashboard"
import { Routes, Route } from "react-router"
import HomePagee from "./components/homePage"
function Main(){
  return(
   <>
      <Routes>
        <Route path="/" element={<HomePagee/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
   </>
  )
}
export default Main