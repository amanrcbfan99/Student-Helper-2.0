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


    const leaderboard = [
        { rank: "01", name: "Rahul Sharma", points: "2,450", initials: "RS" },
        { rank: "02", name: "Priya Singh", points: "2,180", initials: "PS" },
        { rank: "03", name: "Aman Verma", points: "1,950", initials: "AV" },
        { rank: "04", name: "Rohit Kumar", points: "1,820", initials: "RK" },
        { rank: "05", name: "Neha Gupta", points: "1,750", initials: "NG" }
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

                


                {/* MY LIBRARY */}

                <div className="part library-part">

                    <div className="library-text">

                        <span className="small-tag">
                            <Bookmark size={14} />
                            YOUR PERSONAL COLLECTION
                        </span>

                        <h2>
                            Everything You Save,
                            <span> In One Library.</span>
                        </h2>

                        <p>
                            Keep your purchased resources, saved e-books
                            and downloaded study materials organized
                            in one personal library.
                        </p>

                        <div className="library-points">

                            <span><CheckCircle2 size={16} /> Purchased resources</span>
                            <span><CheckCircle2 size={16} /> Saved e-books</span>
                            <span><CheckCircle2 size={16} /> Download history</span>

                        </div>

                        <button className="outline-btn">
                            Explore My Library <ArrowRight size={16} />
                        </button>

                    </div>


                    <div className="library-right">

                        <div className="library-card">

                            <div className="library-card-top">
                                <div>
                                    <Library size={19} />
                                    <strong>My Library</strong>
                                </div>
                                <span>My Collection</span>
                            </div>

                            <div className="library-counts">

                                <div>
                                    <FileText size={20} />
                                    <strong>12</strong>
                                    <span>Resources</span>
                                </div>

                                <div>
                                    <BookOpen size={20} />
                                    <strong>05</strong>
                                    <span>E-Books</span>
                                </div>

                                <div>
                                    <Download size={20} />
                                    <strong>28</strong>
                                    <span>Downloads</span>
                                </div>

                            </div>

                            <div className="library-item">
                                <div className="library-item-icon">
                                    <FileText size={19} />
                                </div>
                                <div>
                                    <strong>Operating System PYQ</strong>
                                    <span>Purchased Resource</span>
                                </div>
                                <Download size={16} />
                            </div>

                            <div className="library-item">
                                <div className="library-item-icon yellow">
                                    <BookOpen size={19} />
                                </div>
                                <div>
                                    <strong>Programming in C</strong>
                                    <span>Saved E-Book</span>
                                </div>
                                <Bookmark size={16} />
                            </div>

                            <div className="library-item">
                                <div className="library-item-icon purple">
                                    <BookMarked size={19} />
                                </div>
                                <div>
                                    <strong>DBMS Study Notes</strong>
                                    <span>Downloaded Material</span>
                                </div>
                                <Download size={16} />
                            </div>

                        </div>

                    </div>

                </div>


                {/* REVIEWS */}

                <div className="part review-part">

                    <div className="part-heading">

                        <span className="small-tag">
                            <Users size={14} />
                            COMMUNITY & TRUST
                        </span>

                        <h2>
                            Built on Student
                            <span> Experiences.</span>
                        </h2>

                        <p>
                            Make better decisions with genuine feedback
                            from buyers, sellers and readers.
                        </p>

                    </div>


                    <div className="review-list">

                        <div className="review-box">

                            <div className="review-icon">
                                <BookMarked size={23} />
                            </div>

                            <h3>Book Reviews</h3>

                            <p>
                                Check book condition, quality and usefulness
                                through feedback from other students.
                            </p>

                            <div className="stars">
                                <Star /><Star /><Star /><Star /><Star />
                            </div>

                            <span>Rate your reading experience</span>

                        </div>


                        <div className="review-box">

                            <div className="review-icon yellow">
                                <ShoppingBag size={23} />
                            </div>

                            <h3>Seller Reviews</h3>

                            <p>
                                Read feedback about sellers before buying
                                second-hand books.
                            </p>

                            <div className="stars">
                                <Star /><Star /><Star /><Star /><Star />
                            </div>

                            <span>Build seller trust</span>

                        </div>


                        <div className="review-box">

                            <div className="review-icon purple">
                                <Users size={23} />
                            </div>

                            <h3>Buyer Reviews</h3>

                            <p>
                                Help the community by sharing genuine
                                experiences with buyers.
                            </p>

                            <div className="stars">
                                <Star /><Star /><Star /><Star /><Star />
                            </div>

                            <span>Build a trusted community</span>

                        </div>

                    </div>

                </div>


                {/* FINAL CTA */}

                <div className="last-banner">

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

                        <button>
                            Get Started for Free
                            <ArrowRight size={17} />
                        </button>

                    </div>

                </div>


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