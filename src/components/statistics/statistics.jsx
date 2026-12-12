import "./statistics.css"


function CardDisplay({cards}){
  let Icon = cards.icon;

    return(
    <div className="card">
      <div className="cardLogo">
        <Icon size={22} strokeWidth={1.8}/>
      </div>
      <div className="cardInfo">
        <p>{cards.cardName}</p>
        <h2>{cards.cardCount}</h2>
        <span>{cards.update}</span>
      </div>
    </div>
    )
}
export default CardDisplay

