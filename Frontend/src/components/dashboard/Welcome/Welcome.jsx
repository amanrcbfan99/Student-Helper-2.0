import WelcomeCard from "./WelcomeCard"
import "./Welcome.css"
import axios from "axios"
import { useEffect, useState } from "react"

 function Welcome() {

    const [user, setUser] = useState(null)
    
    useEffect(()=>{
        
        async function fetchUser(){
            const response = await axios.get("http://localhost:3000/user/me", {
            withCredentials : true
        })
            setUser(response.data.userData)
        }
        fetchUser()

    },[])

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