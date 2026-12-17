import { BookOpen, Bookmark, ArrowRight} from "lucide-react"

function DigitalLibrary(){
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
    return(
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
                            Explore more E-Books <ArrowRight size={16} />
                        </button>
                    </div>

                </div>
    )
}

export default DigitalLibrary