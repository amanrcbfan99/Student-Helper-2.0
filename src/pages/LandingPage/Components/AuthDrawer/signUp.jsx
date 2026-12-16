import { GraduationCap } from "lucide-react"
import { X } from "lucide-react"
import "./authDrawer.css"

function SignUp({CloseEvent, SignUpMode, LoginMode, authMode}){
    return (
        <>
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
                        {authMode!=="Login"?<h1>Create an account</h1>:<h1>Login your account</h1>}
                    </div>
                    <form>
                        {authMode!=="Login"?<input required="true" className="email" type="email" placeholder="Enter your email" />:
                        <input required="true" className="email" type="email" placeholder="Enter your email or Phone number" />
                        }
                        
                        {authMode!=="Login"?<input required="true"  className="mobileNumber" type="tel" placeholder="Enter mobile number"/>:null}
                        {authMode!=="Login"?<input required="true"  className="password" type="password" placeholder="Create a password"/>:<input required="true"  className="password" type="password" placeholder="Enter your password"/>}
                        {authMode!=="Login"?<button className="submit" type="submit">SignUp</button>:<button className="submit" type="submit">Login</button>}
                        {authMode!=="Login"? <span>By creating an account, you agree to our terms and privacy policy</span> : <span>By logging into your account, you agree to our terms and privacy policy</span>}
                    </form>
                    <div className="changeAuth">
                        {authMode!=="Login"?<p>Already have an account? </p>: <p>Do not have an account? </p>} {authMode!=="Login"?<span className="LoginBtn" onClick={LoginMode}>Login</span>:<span className="SignUpBtn" onClick={SignUpMode}>SignUp</span>}
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default SignUp