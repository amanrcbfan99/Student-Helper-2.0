import WelcomeCard from "./welcomeCards"
import "./welcome.css"

function Welcome(){
    const user =
        {
            nickName : "Aman Kashyap",
            points : "120"
        }

    return(
        <div className="Section">
            <WelcomeCard user={user}/>
        </div>
    )
}
export default Welcome