import { ArrowRight, GraduationCap } from "lucide-react"
import { Link } from "react-router"
import "./landingNav.css"

function LandingNav({OpenEvent , LoginMode}){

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
                        <a className="Navlink" href="#HeroPage">Home</a>
                        <a className="Navlink" href="#features" >Features</a>
                        <a className="Navlink" href="#part papers-part" >Explore</a>
                        <a className="Navlink" href="#Last-banner">About</a>
                    </div>
                </div>
                <div className="Auth">
                    <button className="signUp" onClick={OpenEvent}>SignUp</button>
                    <button className="login" onClick={async ()=>{
                        await LoginMode()
                        OpenEvent()
                    }}>Login <ArrowRight id="arrowRight" size={15}/> </button> 
                </div>
            </div>
        </>
    )
}

export default LandingNav