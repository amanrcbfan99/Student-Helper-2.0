import CardDisplay from "./statistics";
import { FileText, NotebookPen, BookOpen, Download } from "lucide-react";
function Statistics() {
  const cardList = [
    {
      id: 1,
      cardName: "PYQ Papers",
      cardCount: 120,
      color: "blue",
      update: "+24 from last month",
      icon : FileText

    },
    {
      id: 2,
      cardName: "Study Notes",
      cardCount: 150,
      color: "yellow",
      update: "+11 from last month",
      icon : NotebookPen
    },
    {
      id: 3,
      cardName: "Books",
      cardCount: 84,
      color: "grey",
      update: "+29 from last month",
      icon : BookOpen
    },
    {
      id: 4,
      cardName: "My Downloads",
      cardCount: 18,
      color: "blue",
      update: "+8 from last month",
      icon : Download
    }
  ];

  return (
    <div className="stats">
      {cardList.map(card => (
        <CardDisplay key={card.id} cards={card} />
      ))}
    </div>
  );
}

export default Statistics;