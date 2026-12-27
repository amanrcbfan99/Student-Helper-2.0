import { GraduationCap } from "lucide-react"
import { X } from "lucide-react"
import "./AuthDrawer.css"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"



function SignUp({ CloseEvent, SignUpMode, LoginMode, authMode }) {
    
    const navigate = useNavigate()

    // Status
    const [loading, setLoading] = useState(false)
    const [msg, setmsg] = useState("")

    // Errors
    const [emailExists, setEmailexists] = useState(false)
    const [usernameExists, setUsernameExists] = useState(false)
    const [registerSuccess, setRegisterSuccess]=useState(false)
    const [userNotFound, setUserNotFound]=useState(false)
    const [wrongPass, setWrongPass]=useState(false)
    const [otherError, setOtherError]=useState(false)
    const [loginSuccess, setLoginSuccess]=useState(false)

    // Input values
    const [formdata, setFormdata] = useState({
        username: "",
        email: "",
        password: ""
    })

    // Clear inputs
    const resetForm = () => {
        setFormdata({
            username: "",
            email: "",
            password: ""
        })
    }

    // Save typed value
    const handleEvent = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }

    // Reset on mode change
    const authChange = () => {
        resetForm()
        setEmailexists(false)
        setUsernameExists(false)
        setRegisterSuccess(false)
        setUserNotFound(false)
        setWrongPass(false)
        setOtherError(false)
        setLoginSuccess(false)
        setmsg("")
    }

    // SignUp request
    const handleSubmit = async (e) => {
        setRegisterSuccess(false)
        setLoading(true)
        e.preventDefault();
        setmsg("")
        setEmailexists(false)
        setUsernameExists(false)

        try {
            const response = await axios.post(
                "http://localhost:3000/user/register",
                formdata,{
                    withCredentials : true
                }
            );

            setmsg(response.data.message);
            setRegisterSuccess(true)
            navigate("/dashboard")

        } catch (error) {
            setmsg(error.response.data.message)
            error.response.data.message === "Username Already Taken" ? setUsernameExists(true) : null
            error.response.data.message === "Email Already registered" ? setEmailexists(true) : null
        }
        finally {
            setLoading(false)
        }
    };

    // Login request
    const handleLoginBtn = async (e)=>{
        setLoginSuccess(false)
        setLoading(true)
        e.preventDefault();
        setmsg("")
        setOtherError(false)
        setUserNotFound(false)
        setWrongPass(false)

        try {

            const loginResponse = await axios.post("http://localhost:3000/user/login", {
                "usernameOrEmail" : formdata.email,
                "password" : formdata.password
            }, 
        {
            withCredentials : true
        })
            setmsg(loginResponse.data.message)
            setLoginSuccess(true)

            navigate("/dashboard")

        }
        
    catch (error) {

        const message = error.response?.data?.message

        if (message === "User not found") {
            setUserNotFound(true)
            setmsg("User not found")
        }
        else if (message === "Incorrect password") {
            setWrongPass(true)
            setmsg("Incorrect password")
        }
        else {
            setOtherError(true)
            setmsg("Something went wrong")
        }

        }
        finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="AuthOverlay">
                <div className="AuthDrawer">
                    <div className="signUpCard">

                        {/* Logo */}
                        <div className="platform">
                            <div className="logo">
                                <GraduationCap size={30} />
                            </div>
                            <div className="title"><h3>Student</h3> <h3>Helper</h3></div>
                        </div>

                        {/* Close button */}
                        <div className="closeDrawer">
                            <button onClick={CloseEvent}><X /></button>
                        </div>

                        {/* Heading */}
                        <div className="heading">
                            <p className="titleTop">GET STARTED</p>
                            {authMode !== "Login"
                                ? <h1>Create an account</h1>
                                : <h1>Login your account</h1>
                            }
                        </div>

                        <form onSubmit={authMode==="Login"?handleLoginBtn:handleSubmit}>

                            {/* Username */}
                            {authMode !== "Login"
                                ? <input
                                    required
                                    name="username"
                                    value={formdata.username}
                                    onChange={handleEvent}
                                    className={usernameExists ? "username inputError" : "username"}
                                    type="tel"
                                    placeholder="Enter Username"
                                />
                                : null
                            }
                            {usernameExists && (
                                <span className="fieldError">
                                    <X size={14} /> Username already taken
                                </span>
                            )}

                            {/* Email */}
                            {authMode !== "Login"

                                ?
                                <>
                                    <input
                                        required
                                        value={formdata.email}
                                        className={emailExists ? "email inputError" : "email"}
                                        onChange={handleEvent}
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                    /> {emailExists && (
                                        <span className="fieldError">
                                            <X size={14} /> Email already registered
                                        </span>
                                    )} </>

                                :

                                <>
                                    <input
                                        required
                                        className={userNotFound ? "email inputError" : "email"}
                                        value={formdata.email}
                                        name="email"
                                        onChange={handleEvent}
                                        placeholder="Enter your email or Username"
                                    />
                                    {userNotFound && (
                                        <span className="fieldError">
                                            <X size={14} /> {msg}
                                        </span>
                                    )}
                                </>
                            }

                            {/* Password */}
                            {authMode !== "Login"
                                ? <input
                                    required
                                    name="password"
                                    value={formdata.password}
                                    onChange={handleEvent}
                                    className="password"
                                    type="password"
                                    placeholder="Create a password"
                                />
                                : <>
                                    <input
                                        required
                                        className={wrongPass ? "password inputError" : "password"}
                                        value={formdata.password}
                                        name="password"
                                        type="password"
                                        onChange={handleEvent}
                                        placeholder="Enter your password"
                                    />
                                     {wrongPass && (
                                        <span className="fieldError">
                                            <X size={14} /> {msg}
                                        </span>
                                    )}
                                </>
                            }

                            {/* Submit button */}
                            {authMode !== "Login"
                                ? <>
                                    <button className="submit" disabled={loading} type="submit">
                                        {loading ? "Please wait..." : "SignUp"}
                                    </button> 
                                    {registerSuccess && (
                                        <span className="successMessage">
                                           Registration successful!
                                        </span>
                                        )}
                                </>
                                :<> <button className="submit" disabled={loading} type="submit">
                                    Login
                                </button>{loginSuccess && (
                                            <span className="successMessage">
                                                Login successful!
                                            </span>
                                        )}

                                        {otherError && (
                                            <span className="fieldError generalError">
                                                <X size={14} /> {msg}
                                            </span>
                                        )}
                                </>
                            }

                            {/* Terms */}
                            {authMode !== "Login"
                                ? <span>By creating an account, you agree to our terms and privacy policy</span>
                                : <span>By logging into your account, you agree to our terms and privacy policy</span>
                            }
                        </form>

                        {/* Switch mode */}
                        <div className="changeAuth">
                            {authMode !== "Login"
                                ? <p>Already have an account? </p>
                                : <p>Do not have an account? </p>
                            } {authMode !== "Login"
                                ? <span className="LoginBtn" onClick={() => { LoginMode(); authChange(); setmsg("")}}>Login</span>
                                : <span className="SignUpBtn" onClick={()=>{SignUpMode(); authChange(); setmsg("")}}>SignUp</span>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default SignUp