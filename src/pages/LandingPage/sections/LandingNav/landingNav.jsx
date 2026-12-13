import { ArrowRight, GraduationCap } from "lucide-react"
import { Link } from "react-router"
import "./landingNav.css"

function LandingNav(){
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
                    <Link className="login" to="/login">Login</Link>
                    <Link className="signUp" to="/signup">SignUp <ArrowRight size={15}/></Link>
                </div>
            </div>
        </>
    )
}

export default LandingNav