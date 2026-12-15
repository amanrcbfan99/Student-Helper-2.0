import { FileText, CheckCircle2, ArrowRight, GraduationCap, Search, Icon, Download, BookOpen, BookMarked} from "lucide-react";

function StudyResources(){
    const resources = [
        {
            title: "FEEE",
            subtitle: "Previous Year Question Paper",
            semester: "Semester 2",
            year: "2025",
            type: "PYQ",
            icon: FileText,
            color: "blue"
        },
        {
            title: "DBMS",
            subtitle: "Complete Study Notes",
            semester: "Semester 3",
            year: "Updated",
            type: "Notes",
            icon: BookOpen,
            color: "yellow"
        },
        {
            title: "Engneering Mechanics",
            subtitle: "Study Material",
            semester: "Semester 2",
            year: "2025",
            type: "Notes",
            icon: BookMarked,
            color: "purple"
        }
    ];
    return (
        <div id="part papers-part" className="part papers-part">

                    <div className="papers-text">

                        <span className="small-tag">
                            <FileText size={14} />
                            STUDY RESOURCES
                        </span>

                        <h2>
                            Prepare Better with
                            <span> the Right Resources.</span>
                        </h2>

                        <p>
                            Stop searching everywhere for study materials.
                            Find previous year papers, subject-wise notes
                            and important academic resources together.
                        </p>

                        <ul className="tick-list">
                            <li>
                                <CheckCircle2 size={17} />
                                Semester-wise PYQ collection
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Subject-wise study notes
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Easy resource downloads
                            </li>
                            <li>
                                <CheckCircle2 size={17} />
                                Search and filter resources
                            </li>
                        </ul>

                        <button className="link-btn">
                            Explore Resources <ArrowRight size={17} />
                        </button>

                    </div>


                    <div className="papers-card">

                        <div className="papers-card-top">

                            <div>
                                <span>RESOURCE LIBRARY</span>
                                <h3>Find Your Study Material</h3>
                            </div>

                            <div className="papers-card-icon">
                                <GraduationCap size={22} />
                            </div>

                        </div>


                        <div className="search-box">
                            <Search size={17} />
                            <span>Search PYQs, notes, subjects...</span>
                        </div>


                        <div className="filter-row">
                            <span className="selected">All Resources</span>
                            <span>PYQs</span>
                            <span>Notes</span>
                        </div>


                        <div className="paper-list">

                            {resources.map((item, index) => {

                                const Icon = item.icon;

                                return (

                                    <div className="paper-item" key={index}>

                                        <div className={`paper-icon ${item.color}`}>
                                            <Icon size={21} />
                                        </div>

                                        <div className="paper-info">
                                            <h4>{item.title}</h4>
                                            <p>{item.subtitle}</p>
                                            <span>
                                                {item.semester} · {item.year}
                                            </span>
                                        </div>

                                        <div className="download-icon">
                                            <Download size={17} />
                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                        <div className="papers-card-bottom">
                            <span>Explore all study resources</span>
                            <ArrowRight size={16} />
                        </div>

                    </div>

                </div>
    )
}

export default StudyResources