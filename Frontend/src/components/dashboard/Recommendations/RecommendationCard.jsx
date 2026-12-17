import "./Recommendations.css"
function RecommendationCard({cards}){
    let Icon= cards.icon
    return (
        
        <div className="card">
            <div className="CardLogo">
                <Icon size={15}/>
            </div>
            <div className="CardData">
                <h4>{cards.title}</h4>
                <span>
                    {cards.type} . {cards.ClassOrSem}
                </span>
            </div>
        </div>
    )
}

export default RecommendationCard