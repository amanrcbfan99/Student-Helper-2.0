import { GraduationCap } from "lucide-react"
import { X } from "lucide-react"
import "./authDrawer.css"

function SignUp({CloseEvent}){
    return (
        <div className="AuthOverlay">
            <div className="AuthDrawer">
                <div className="signUpCard">
                    <div className="platform">
                        <div className="logo">
                            <GraduationCap size={30}/>
                        </div>
                        <div className="title"><h3>Student</h3> <h3>Helper</h3></div>
                    </div>
                    <div className="closeDrawer">
                        <button onClick={CloseEvent}><X/></button>
                    </div>
                    <div className="heading">
                        <p className="titleTop">GET STARTED</p>
                        <h1>Create an account</h1>
                    </div>
                    <form>
                        <input required="true" className="email" type="email" placeholder="Enter your email" />
                        <input required="true"  className="mobileNumber" type="tel" placeholder="Enter mobile number"/>
                        <input required="true"  className="password" type="password" placeholder="Create a password"/>
                        <button className="submit" type="submit">SignUp</button>
                        <span>By creating an account, you agree to our terms and privacy policy</span>
                    </form>
                    <div className="changeAuth">
                        <p>Already have an account?</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default SignUp