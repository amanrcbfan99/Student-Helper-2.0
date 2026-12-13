import { Link } from "react-router"
import { Zap, CircleCheckBig } from "lucide-react"
import "./hero.css"
import LandingNav from "../LandingNav/landingNav"
function Hero(){
    return (
        <>
        {/* <LandingNav/> */}
        
        <div className="HeroPage">
            <div className="tagline">
                <span><Zap size={15}/>Your Academic Companion</span>
            </div>
            <div className="title">
                <div className="titleTop">
                    <h1>Everything You Need For</h1>
                </div>
                <div className="titleBottom">
                    <h1>Your Academic Journey</h1>
                </div>
                <div className="para">
                    <p>Access Previous year papers, study notes, books and useful acedmic</p>
                    <p>resources, all in one Place. Make your learning journey simpler and </p>
                    <p>smarter</p>
                </div>
            </div>

            <div className="bottomLinks">
                <Link to={"/signup"} className="getStarted">Get Started</Link>
                <Link to={"/explore"} className="ExploreResources">Explore Resources</Link>
            </div>

            <div className="trust">
                <span>
                    <CircleCheckBig size={15}/> East to use    <CircleCheckBig size={15}/>Organized resources   <CircleCheckBig size={15}/>Made for students
                </span>
            </div>
        </div>
        </>
    )
}

export default Hero