import { ShoppingBag, Upload, ArrowRight, BookMarked, ShieldCheck } from "lucide-react";

function StudyMarketPlace(){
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
    return(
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
    )
}

export default StudyMarketPlace