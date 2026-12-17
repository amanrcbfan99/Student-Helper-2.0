import { Users, BookMarked, Star, ShoppingBag } from "lucide-react"

function Reviews(){
    const reviewCategories = [
        "Book Reviews",
        "Seller Reviews",
        "Buyer Reviews"
    ];
    return (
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

    )
}

export default Reviews