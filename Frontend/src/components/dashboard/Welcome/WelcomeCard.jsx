import "./Welcome.css"

function WelcomeCard({user}){
    
    return (
        <>
        
        <div className="WelcomeMsg">
            <div className="title">
                <h2>Welcome {user.username},</h2>
            </div>

            <div className="tagline">
                <p>Your learning journey starts here. Explore study mateials, practice 
                    previous year papers and prepare smarter for your exams.
                </p>
            </div>

            <div className="btns">
                <button>Browse PYQs</button> <button>Explore Notes</button>
            </div>
        </div>

        <div className="Leaderboard">
            <button>Explore Leaderboard</button>
            <span>Your Points : {user.loyalityPoints}</span>
        </div>
           
        
        
        </>
            

        
    )
}

export default WelcomeCard