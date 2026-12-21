import { GraduationCap } from "lucide-react"
import { X } from "lucide-react"
import "./AuthDrawer.css"
import { useState } from "react"
import axios from "axios"


function SignUp({CloseEvent, SignUpMode, LoginMode, authMode}){
    const [loading, setLoading]=useState(false)
    const [msg, setmsg]=useState("")
    const [formdata, setFormdata]= useState({
    username : "",
    email : "",
    password : ""

})
const handleEvent = (e)=>{
    setFormdata({
        ...formdata,
        [e.target.name] : e.target.value 
    })
}
const handleSubmit = async (e) => {
    setLoading(true)
    e.preventDefault();
    setmsg("")

    try {
        const response = await axios.post(
            "http://localhost:3000/user/auth",
            formdata
        );

        setmsg(response.data.message);

    } catch (error) {
        setmsg(error.response.data.message );
    }
    finally {
        setLoading(false)
    }
};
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
                    <form onSubmit={handleSubmit}>
                        {authMode!=="Login"?<input required name="username" onChange={handleEvent}  className="username" type="tel" placeholder="Enter Username"/>:null}
                        {authMode!=="Login"?<input required className="email" onChange={handleEvent} type="email" name="email" placeholder="Enter your email" />:
                        <input required className="email" type="email" name="email" onChange={handleEvent} placeholder="Enter your email or Username" />
                        }
                        {authMode!=="Login"?<input required name="password" onChange={handleEvent} className="password" type="password" placeholder="Create a password"/>:<input required  className="password" name="password" type="password" onChange={handleEvent} placeholder="Enter your password"/>}
                        {msg===""?null:<p>{msg}</p>}
                        {authMode!=="Login"?<button className="submit" disabled={loading} type="submit">{loading?"Please wait...":"SignUp"}</button>:<button className="submit" onClick={handleSubmit} type="submit">Login</button>}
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