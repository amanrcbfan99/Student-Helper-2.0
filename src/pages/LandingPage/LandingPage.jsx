import Hero from "./sections/Hero/hero";
import LandingNav from "./sections/LandingNav/landingNav";
import SignUp from "./Components/AuthDrawer/signUp";
import { useState } from "react";
import LandingPagePreview from "./sections/DashboardPreview/DashboardPreview";

function Landingpage(){
    const [isDrawerOpen, SetIsDrawerOpen]=useState(false)

    const OpenAuth = ()=>{
        SetIsDrawerOpen(true)
    }
    const CloseAuth = ()=>{
        SetIsDrawerOpen(false)
    }
    return (
        <>
            <LandingNav OpenEvent={OpenAuth}/>
            <Hero OpenEvent={OpenAuth}/>
            <LandingPagePreview OpenEvent={OpenAuth}/>
            {isDrawerOpen?<SignUp CloseEvent={CloseAuth}/>:null}
        </>
        
    )
}
export default Landingpage