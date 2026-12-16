import { Sparkles, ArrowRight,ShieldCheck } from "lucide-react"
const stats = [
        { value: "1,200+", label: "Previous Year Papers" },
        { value: "850+", label: "Study Materials" },
        { value: "320+", label: "E-Books Available" },
        { value: "100%", label: "Student Focused" }
    ];
function StatsAndTagline(){
    return(
        <>
            <div className="intro">
        
                            <span className="small-tag">
                                <Sparkles size={14} />
                                WELCOME TO STUDENT HELPER
                            </span>
        
                            <h2>
                                Your Entire Student Life,
                                <span> Simplified.</span>
                            </h2>
        
                            <p>
                                From finding study materials to buying and selling books,
                                everything you need for your academic journey is available
                                in one place.
                            </p>
        
                            <div className="intro-buttons">
                                <a href="#feature-list" className="blue-btn">
                                    Explore Resources
                                    <ArrowRight size={17} />
                                </a>
        
                                <span className="made-for-text">
                                    <ShieldCheck size={16} />
                                    Made for Students
                                </span>
                            </div>
        
                        </div>
        
        
                        {/* PLATFORM STATS */}
        
                        <div className="numbers-row">
        
                            {stats.map((item, index) => (
        
                                <div className="number-box" key={index}>
                                    <h3>{item.value}</h3>
                                    <p>{item.label}</p>
                                </div>
        
                            ))}
        
                        </div>
        </>
    )
}

export default StatsAndTagline