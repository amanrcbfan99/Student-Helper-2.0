import { NavLink, Link } from "react-router"

function HomePagee(){
    return(
       <>
        <h1>Home Page</h1>
        <Link to={"/dashboard"}>Dashboard</Link>
       </>
    )
}

export default HomePagee