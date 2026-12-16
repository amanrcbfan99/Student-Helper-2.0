import { GraduationCap } from "lucide-react"

function Footer(){
    return (
        
                <footer id="Page-Footer" className="page-footer">

                    <div className="footer-left">

                        <div className="footer-logo">
                            <GraduationCap size={24} />
                        </div>

                        <div>
                            <h3>Student Helper</h3>
                            <p>Your learning companion.</p>
                        </div>

                    </div>

                    <p>
                        © 2026 Student Helper. Made for students.
                    </p>
                    <p>
                        Developed and Managed by @ AMAN KASHYAP
                    </p>

                    <div className="footer-links">
                        <span>About</span>
                        <span>Contact</span>
                        <span>Privacy</span>
                        <span>Terms</span>
                    </div>

                </footer>
    )
}

export default Footer