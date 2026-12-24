import Hero from "../../components/landing/Hero/Hero";
import LandingNav from "../../components/landing/LandingNav/LandingNav";
import SignUp from "../../components/auth/AuthDrawer/SignUp";
import { useState } from "react";
import LandingSections from "../../components/landing/LandingSections/LandingSections";
import { Router } from "react-router-dom";

function LandingPage(){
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
            <LandingSections OpenEvent={OpenAuth} SignUpMode={SignUpMode}/>
            {isDrawerOpen?<SignUp CloseEvent={CloseAuth} SignUpMode={SignUpMode} LoginMode={LoginMode} authMode={authMode}/>:null}

        </>
        
    )
}
export default LandingPage