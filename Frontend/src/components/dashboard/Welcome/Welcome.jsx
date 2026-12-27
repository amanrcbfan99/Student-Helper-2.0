import WelcomeCard from "./WelcomeCard"
import "./Welcome.css"
import axios from "axios"
import { useEffect, useState } from "react"

 function Welcome({user}) {

    if (!user) {
        return <p>Loading user...</p>
    }

    return (
        <div className="Section">
            <WelcomeCard user={user} />
        </div>
    )
}

export default Welcome