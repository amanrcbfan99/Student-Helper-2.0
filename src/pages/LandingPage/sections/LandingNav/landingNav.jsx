import { ArrowRight, GraduationCap } from "lucide-react"
import { Link } from "react-router"
import "./landingNav.css"

function LandingNav({OpenEvent}){
    return(
        <>
            <div className="landing-navbar">
                <div className="left-section">
                    <div className="logo">
                        <GraduationCap size={35}/>
                    </div>

                    <div className="title">
                        <h3>Student</h3> <h3>Helper</h3>
                    </div>
                </div>
                <div className="center-section">
                    <div className="Navlinks">
                        <Link  className="Navlink" to="/">Home</Link>
                        <Link className="Navlink" to="/explore" >Explore</Link>
                        <Link className="Navlink" to="/features" >Features</Link>
                        <Link className="Navlink" to="/about">About</Link>
                    </div>
                </div>
                <div className="Auth">
                    <button className="signUp" onClick={OpenEvent}>SignUp</button>
                    <button className="login">Login <ArrowRight size={15}/> </button> 
                </div>
            </div>
        </>
    )
}

export default LandingNav