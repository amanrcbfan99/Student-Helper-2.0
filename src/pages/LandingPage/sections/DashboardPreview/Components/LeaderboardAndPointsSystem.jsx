import { Trophy, Crown, ArrowRight, Sparkles, CheckCircle2, Clock, Star, ArrowUpRight, TrendingUp, Upload, BookOpen, ClipboardCheck} from "lucide-react";

function LeaderboardAndPointsSystem(){
     const leaderboard = [
        { rank: "01", name: "Rahul Sharma", points: "2,450", initials: "RS" },
        { rank: "02", name: "Priya Singh", points: "2,180", initials: "PS" },
        { rank: "03", name: "Aman Verma", points: "1,950", initials: "AV" },
        { rank: "04", name: "Rohit Kumar", points: "1,820", initials: "RK" },
        { rank: "05", name: "Neha Gupta", points: "1,750", initials: "NG" }
    ];

    return (
        <div className="part rank-part">

                    <div className="part-heading">

                        <span className="small-tag">
                            <Trophy size={14} />
                            LEARN. EARN POINTS. RISE.
                        </span>

                        <h2>
                            Your Efforts Deserve
                            <span> Recognition.</span>
                        </h2>

                        <p>
                            Stay active, complete learning activities,
                            earn points and compete with students across
                            the platform.
                        </p>

                    </div>


                    <div className="rank-layout">

                        <div className="rank-left">

                            <div className="rank-top">

                                <div>
                                    <span>WEEKLY RANKINGS</span>
                                    <h3>Top 100 Students</h3>
                                </div>

                                <div className="week-tag">
                                    <Trophy size={16} />
                                    Weekly
                                </div>

                            </div>


                            <div className="top-three">

                                <div className="top-student second">
                                    <div className="circle-pic silver">
                                        PS
                                    </div>
                                    <span className="circle-number">2</span>
                                    <h4>Priya Singh</h4>
                                    <p>2,180 pts</p>
                                </div>

                                <div className="top-student first">
                                    <Crown className="crown-icon" size={23} />
                                    <div className="circle-pic gold">
                                        RS
                                    </div>
                                    <span className="circle-number">1</span>
                                    <h4>Rahul Sharma</h4>
                                    <p>2,450 pts</p>
                                </div>

                                <div className="top-student third">
                                    <div className="circle-pic bronze">
                                        AV
                                    </div>
                                    <span className="circle-number">3</span>
                                    <h4>Aman Verma</h4>
                                    <p>1,950 pts</p>
                                </div>

                            </div>


                            <div className="rank-table">

                                <div className="table-head">
                                    <span>RANK</span>
                                    <span>STUDENT</span>
                                    <span>POINTS</span>
                                </div>

                                {leaderboard.map((student, index) => (

                                    <div className="table-row" key={index}>
                                        <span className="table-rank">
                                            #{student.rank}
                                        </span>

                                        <div className="table-student">
                                            <div>{student.initials}</div>
                                            <strong>{student.name}</strong>
                                        </div>

                                        <span className="table-points">
                                            {student.points}
                                        </span>
                                    </div>

                                ))}

                            </div>


                            <div className="rank-bottom">
                                <span>Showing sample Top 5 of Top 100</span>
                                <span>View Leaderboard <ArrowRight size={14} /></span>
                            </div>

                        </div>


                        <div className="rank-right">

                            <div className="premium-box">

                                <div className="premium-glow"></div>

                                <span className="premium-tag">
                                    <Sparkles size={13} />
                                    EXCLUSIVE REWARD
                                </span>

                                <div className="premium-medal">
                                    <Crown size={42} />
                                    <div>
                                        <Star size={15} />
                                    </div>
                                </div>

                                <h3>
                                    Student Helper
                                    <span> Premium</span>
                                </h3>

                                <p>
                                    Reach the Top 3 and earn your
                                    exclusive Premium badge.
                                </p>

                                <div className="premium-point">
                                    <CheckCircle2 size={15} />
                                    Premium badge for 30 days
                                </div>

                                <div className="premium-point">
                                    <CheckCircle2 size={15} />
                                    Special recognition
                                </div>

                                <div className="premium-days">
                                    <Clock size={14} />
                                    Validity: 30 Days
                                </div>

                            </div>


                            <div className="my-rank">

                                <div className="my-rank-icon">
                                    <TrendingUp size={21} />
                                </div>

                                <div>
                                    <span>YOUR RANK</span>
                                    <h3>#142</h3>
                                    <p>245 points this week</p>
                                </div>

                                <ArrowUpRight size={19} />

                            </div>

                            <p className="rank-note">
                                Not in the Top 100 yet? No problem.
                                You can always see your own rank and
                                keep working towards the top.
                            </p>

                        </div>

                    </div>


                    <div className="points-box">

                        <h3>How to Earn Points?</h3>

                        <div className="points-list">

                            <div>
                                <ClipboardCheck size={20} />
                                <h4>Mock Tests</h4>
                                <span>Earn points through tests</span>
                            </div>

                            <div>
                                <Upload size={20} />
                                <h4>Contributions</h4>
                                <span>Upload useful resources</span>
                            </div>

                            <div>
                                <Star size={20} />
                                <h4>Helpful Reviews</h4>
                                <span>Share genuine feedback</span>
                            </div>

                            <div>
                                <BookOpen size={20} />
                                <h4>Learning Activity</h4>
                                <span>Stay active on the platform</span>
                            </div>

                        </div>

                    </div>

                </div>
    )
}

export default LeaderboardAndPointsSystem