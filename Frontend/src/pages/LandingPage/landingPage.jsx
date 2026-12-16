import Hero from "./sections/Hero/hero";
import LandingNav from "./sections/LandingNav/landingNav";
import SignUp from "./Components/AuthDrawer/signUp";
import { useState } from "react";
import LandingPagePreview from "./sections/DashboardPreview/DashboardPreview";

function Landingpage(){
    const [isDrawerOpen, SetIsDrawerOpen]=useState(false)
    const [authMode, setAuthMode]= useState("signUp")

    const OpenAuth = ()=>{
        SetIsDrawerOpen(true)
    }
    const CloseAuth = ()=>{
        SetIsDrawerOpen(false)
    }
    const SignUpMode = ()=>{
        setAuthMode("SignUp")
    }
    const LoginMode = ()=>{
        setAuthMode("Login")
    }
    return (
        <>
            <LandingNav OpenEvent={OpenAuth} LoginMode={LoginMode} SignUpMode={SignUpMode}/>
            <Hero OpenEvent={OpenAuth} SignUpMode={SignUpMode}/>
            <LandingPagePreview OpenEvent={OpenAuth} SignUpMode={SignUpMode}/>
            {isDrawerOpen?<SignUp CloseEvent={CloseAuth} SignUpMode={SignUpMode} LoginMode={LoginMode} authMode={authMode}/>:null}
        </>
        
    )
}
export default Landingpage