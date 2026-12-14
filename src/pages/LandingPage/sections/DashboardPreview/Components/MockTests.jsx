import { ClipboardCheck, CheckCircle2, ArrowRight, Clock, Zap } from "lucide-react"

function MockTest(){
    return (
        <div className="part test-part">

                    <div className="test-text">

                        <span className="small-tag">
                            <ClipboardCheck size={14} />
                            TEST YOUR PREPARATION
                        </span>

                        <h2>
                            Practice Smart.
                            <span> Score Better.</span>
                        </h2>

                        <p>
                            Test your knowledge with affordable online
                            mock tests. Practice important questions,
                            improve your preparation and track your performance.
                        </p>

                        <div className="test-points">

                            <div>
                                <CheckCircle2 size={17} />
                                Subject-based practice
                            </div>

                            <div>
                                <CheckCircle2 size={17} />
                                Performance evaluation
                            </div>

                            <div>
                                <CheckCircle2 size={17} />
                                Affordable tests starting at ₹19
                            </div>

                        </div>

                        <button className="blue-btn">
                            Explore Mock Tests <ArrowRight size={16} />
                        </button>

                    </div>


                    <div className="test-right">

                        <div className="test-card">

                            <div className="test-card-top">
                                <span>MOCK TEST PREVIEW</span>
                                <span className="live-dot">● Practice</span>
                            </div>

                            <div className="test-bar">
                                <div></div>
                            </div>

                            <span className="question-no">
                                QUESTION 01 / 20
                            </span>

                            <h3>
                                Which of the following is an operating system?
                            </h3>

                            <div className="answer selected">
                                <span>A</span>
                                Linux
                                <CheckCircle2 size={17} />
                            </div>

                            <div className="answer">
                                <span>B</span>
                                HTML
                            </div>

                            <div className="answer">
                                <span>C</span>
                                CSS
                            </div>

                            <div className="answer">
                                <span>D</span>
                                JavaScript
                            </div>

                            <div className="test-card-bottom">
                                <span><Clock size={14} /> 30 Minutes</span>
                                <span>Practice Question</span>
                            </div>

                        </div>

                        <div className="test-floating-box">
                            <Zap size={18} />
                            <div>
                                <strong>Learn by Practicing</strong>
                                <span>Improve every day</span>
                            </div>
                        </div>

                    </div>

                </div>

    )
}

export default MockTest