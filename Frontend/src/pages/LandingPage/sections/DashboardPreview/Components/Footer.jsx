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
                        © 2026 Student Helper, All rights reserved.
                    </p>
                    <p>
                        Developed and Managed by @ AMAN KASHYAP
                    </p>

                    <div className="footer-links">

    <div className="footer-item">
        <span>Contact</span>

        <div className="footer-popup">
            <p>Email: studenthelper249@gmail.com</p>
        </div>
    </div>

    <div className="footer-item">
        <span>About</span>

        <div className="footer-popup">
            <p>About Student Helper</p>
            <p>Our mission is to simplify student life.</p>
        </div>
    </div>

</div>

                </footer>
    )
}

export default Footer