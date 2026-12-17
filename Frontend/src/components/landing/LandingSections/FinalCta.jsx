import { GraduationCap, ArrowRight } from "lucide-react"

function FinalCta({SignUpMode, OpenEvent}){
    return (
        <div id="Last-banner" className="last-banner">

                    <div className="banner-circle one"></div>
                    <div className="banner-circle two"></div>

                    <div className="banner-text">

                        <span>
                            <GraduationCap size={17} />
                            YOUR ACADEMIC JOURNEY STARTS HERE
                        </span>

                        <h2>
                            Make Your Student Life
                            <br />
                            A Little Easier.
                        </h2>

                        <p>
                            Find resources, explore books, practice tests
                            and grow with a community of students.
                        </p>

                        <button onClick={async()=>{
                            await SignUpMode()
                            OpenEvent()
                        }}>
                            Get Started for Free
                            <ArrowRight size={17} />
                        </button>

                    </div>

                </div>
    )
}

export default FinalCta