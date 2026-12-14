import { Icon, ArrowUpRight, FileText, BookOpen, Library, ShoppingBag, ClipboardCheck, Trophy} from "lucide-react";

function FeaturesSection(){
    const features = [
        {
            icon: FileText,
            title: "Previous Year Papers",
            description: "Access previous year question papers to understand exam patterns and prepare smarter.",
            color: "blue"
        },
        {
            icon: BookOpen,
            title: "Study Notes",
            description: "Find useful notes and study materials organized according to your subjects.",
            color: "yellow"
        },
        {
            icon: Library,
            title: "E-Book Library",
            description: "Explore a collection of free and paid e-books for your academic journey.",
            color: "purple"
        },
        {
            icon: ShoppingBag,
            title: "Buy & Sell Books",
            description: "Sell your old books or find affordable second-hand books from other students.",
            color: "green"
        },
        {
            icon: ClipboardCheck,
            title: "Mock Tests",
            description: "Practice with online mock tests and check your preparation before exams.",
            color: "orange"
        },
        {
            icon: Trophy,
            title: "Weekly Leaderboard",
            description: "Earn points through learning activities, improve your rank and win rewards.",
            color: "pink"
        }
    ];

    return (

        <div className="part features-part">

                    <div className="part-heading">

                        <span className="small-tag">
                            WHAT YOU GET
                        </span>

                        <h2>
                            Everything You Need to
                            <span> Learn Better</span>
                        </h2>

                        <p>
                            One platform with all the essential tools
                            for your studies and preparation.
                        </p>

                    </div>


                    <div className="feature-list">

                        {features.map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <div className="feature-box" key={index}>

                                    <div className={`feature-icon ${item.color}`}>
                                        <Icon size={23} />
                                    </div>

                                    <h3>{item.title}</h3>

                                    <p>{item.description}</p>

                                    <span className="feature-link">
                                        Explore <ArrowUpRight size={15} />
                                    </span>

                                </div>

                            );

                        })}

                    </div>

                </div>

    )
}

export default FeaturesSection