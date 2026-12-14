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
import PageTwo from "./Stats";
import StatsAndTagline from "./Stats";
import FeaturesSection from "./FeaturesSection";
import StudyResources from "./StudyResources";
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

    const usedBooks = [
        {
            title: "Engineering Mathematics",
            condition: "Good Condition",
            price: "₹180",
            oldPrice: "₹350",
            seller: "Verified Seller",
            initials: "AS",
            color: "used-blue"
        },
        {
            title: "Data Structures",
            condition: "Like New",
            price: "₹220",
            oldPrice: "₹400",
            seller: "Verified Seller",
            initials: "RK",
            color: "used-yellow"
        },
        {
            title: "Computer Networks",
            condition: "Good Condition",
            price: "₹150",
            oldPrice: "₹300",
            seller: "Verified Seller",
            initials: "PS",
            color: "used-purple"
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

                {/*Page 2*/}

                <PageTwo/>

                {/* FEATURES */}

                <FeaturesSection/>


                {/* PYQ AND NOTES */}

                <StudyResources/>


                {/* EBOOK LIBRARY */}

                <div className="part ebooks-part">

                    <div className="part-heading">

                        <span className="small-tag">
                            <BookOpen size={14} />
                            DIGITAL LIBRARY
                        </span>

                        <h2>
                            Read More. Learn More.
                            <span> Grow More.</span>
                        </h2>

                        <p>
                            Explore a growing collection of digital books
                            for your learning needs.
                        </p>

                    </div>


                    <div className="book-list">

                        {books.map((book, index) => (

                            <div className="book-box" key={index}>

                                <div className={`book-cover ${book.color}`}>

                                    <span className="book-tag">
                                        {book.label}
                                    </span>

                                    <div className="book-icon">
                                        <BookOpen size={43} />
                                    </div>

                                    <div className="book-cover-text">
                                        <span>STUDENT HELPER</span>
                                        <h3>{book.title}</h3>
                                        <p>{book.author}</p>
                                    </div>

                                </div>

                                <div className="book-details">
                                    <span>{book.category}</span>
                                    <h4>{book.title}</h4>
                                    <div className="book-price-row">
                                        <span>{book.price}</span>
                                        <Bookmark size={17} />
                                    </div>
                                </div>

                            </div>

                        ))}

                    </div>

                    <div className="center-btn">
                        <button className="outline-btn">
                            Explore E-Books <ArrowRight size={16} />
                        </button>
                    </div>

                </div>


                {/* BUY AND SELL MARKETPLACE */}

                <div className="part market-part">

                    <div className="part-heading">

                        <span className="small-tag">
                            <ShoppingBag size={14} />
                            STUDENT MARKETPLACE
                        </span>

                        <h2>
                            Give Your Old Books
                            <span> a New Life.</span>
                        </h2>

                        <p>
                            Have books you no longer need? Sell them to
                            another student. Looking for affordable books?
                            Find them here.
                        </p>

                    </div>


                    <div className="sell-buy-row">

                        <div className="sell-buy-box sell">

                            <div className="sell-buy-icon">
                                <Upload size={25} />
                            </div>

                            <div>
                                <h3>Want to Sell Books?</h3>
                                <p>Upload your old books and reach students who need them.</p>
                            </div>

                            <button>
                                Sell Your Books <ArrowRight size={15} />
                            </button>

                        </div>


                        <div className="sell-buy-box buy">

                            <div className="sell-buy-icon">
                                <ShoppingBag size={25} />
                            </div>

                            <div>
                                <h3>Looking for Books?</h3>
                                <p>Discover affordable second-hand books from students.</p>
                            </div>

                            <button>
                                Browse Books <ArrowRight size={15} />
                            </button>

                        </div>

                    </div>


                    <div className="market-heading">
                        <div>
                            <h3>Recently Listed Books</h3>
                            <p>Find your next study companion.</p>
                        </div>

                        <span>View Marketplace <ArrowRight size={14} /></span>
                    </div>


                    <div className="used-list">

                        {usedBooks.map((book, index) => (

                            <div className="used-box" key={index}>

                                <div className={`used-cover ${book.color}`}>
                                    <BookMarked size={48} />
                                    <span>SECOND HAND</span>
                                </div>

                                <div className="used-info">
                                    <span className="condition">
                                        {book.condition}
                                    </span>

                                    <h4>{book.title}</h4>

                                    <div className="price-row">
                                        <strong>{book.price}</strong>
                                        <del>{book.oldPrice}</del>
                                    </div>

                                    <div className="seller-row">
                                        <div>{book.initials}</div>
                                        <span>{book.seller}</span>
                                        <ShieldCheck size={14} />
                                    </div>
                                </div>

                            </div>

                        ))}

                    </div>

                </div>


                {/* MOCK TESTS */}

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


                {/* LEADERBOARD */}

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