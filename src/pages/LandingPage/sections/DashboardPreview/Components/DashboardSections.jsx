import {
    BookOpen,
    FileText,
    Library,
    ShoppingBag,
    ClipboardCheck,
    Trophy,
    Download,
    ArrowRight,
    ArrowUpRight,
    GraduationCap,
    Star,
    Crown,
    Search,
    BookMarked,
    Bookmark,
    ShieldCheck,
    CheckCircle2,
    Users,
    Sparkles,
    Quote,
    Medal,
    TrendingUp,
    Clock,
    Layers,
    Heart,
    Upload,
    Eye,
    Zap
} from "lucide-react";

import "./DashboardSections.css";
import StatsAndTagline from "./Stats";
import FeaturesSection from "./FeaturesSection";
import StudyResources from "./StudyResources";
import DigitalLibrary from "./DigitalLibrary";
import StudyMarketPlace from "./StudyMarketPlace";
import MockTest from "./MockTests";
import LeaderboardAndPointsSystem from "./LeaderboardAndPointsSystem";
import MyLibrary from "./MyLibrary";
import Reviews from "./Reviews";
import FinalCTA from "./FinalCTa";
function DashboardPreview() {


    

    const books = [
        {
            title: "Applied Mathematics",
            author: "Academic Edition",
            price: "19rs",
            category: "Maths",
            color: "book-blue",
            label: "Paid"
        },
        {
            title: "Applied Physics",
            author: "Study Edition",
            price: "Free",
            category: "Physics",
            color: "book-purple",
            label: "FREE"
        },
        {
            title: "Programming in C",
            author: "Learning Series",
            price: "19rs",
            category: "Programming",
            color: "book-yellow",
            label: "PAID"
        },
        {
            title: "DSA",
            author: "Student Edition",
            price: "Free",
            category: "Computer Science",
            color: "book-green",
            label: "Free"
        }
    ];


    
    const reviewCategories = [
        "Book Reviews",
        "Seller Reviews",
        "Buyer Reviews"
    ];

    return (

        <section className="home-section">

            {/* INTRO */}

            <div className="wrapper">

                {/*Stats And Tagline*/}

                <StatsAndTagline/>

                {/* FEATURES */}

                <FeaturesSection/>


                {/* PYQ AND NOTES */}

                <StudyResources/>


                {/* EBOOK LIBRARY */}

                <DigitalLibrary/>


                {/* BUY AND SELL MARKETPLACE */}

                <StudyMarketPlace/>


                {/* MOCK TESTS */}

                <MockTest/>

                {/* LEADERBOARD */}

                <LeaderboardAndPointsSystem/>


                {/* MY LIBRARY */}

                <MyLibrary/>



                {/* REVIEWS */}

                <Reviews/>

                {/* FINAL CTA */}

                <FinalCTA/>


                {/* FOOTER */}

                <footer className="page-footer">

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

                    <div className="footer-links">
                        <span>About</span>
                        <span>Contact</span>
                        <span>Privacy</span>
                        <span>Terms</span>
                    </div>

                </footer>

            </div>

        </section>
    );
}

export default DashboardPreview;