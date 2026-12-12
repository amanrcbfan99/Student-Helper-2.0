import { FileText, BookOpen } from "lucide-react";
import RecomendationCards from "./recomendationCard";
import "./recomendation.css"
function Recomended(){
    let RecomendedData=[
        {
            id : 1,
            title : "Mathematics II",
            type : "Book",
            ClassOrSem : "2nd Sem",
            icon : BookOpen

        },
        {
            id : 2,
            title : "Physics II",
            type : "Book",
            ClassOrSem : "2nd Sem",
            icon : BookOpen

        },
        {
            id : 3,
            title : "Engneering Graphics",
            type : "PYQ 2025",
            ClassOrSem : "2nd Sem",
            icon : FileText

        }
    ]
    return (
        <div className="Panel">
            <div className="Title">
                <h2>Recomendation</h2>
            </div>
            {RecomendedData.map(card=>(
                <RecomendationCards key={card.id} cards={card}/>
            ))}
        </div>
    )
}

export default Recomended