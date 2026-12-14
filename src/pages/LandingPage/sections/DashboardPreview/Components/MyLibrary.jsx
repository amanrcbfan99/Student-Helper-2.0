import { CheckCircle2, ArrowRight, Library, BookOpen, FileText, Download, BookMarked, Bookmark  } from "lucide-react"

function MyLibrary(){
    
    return (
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
    )
}

export default MyLibrary