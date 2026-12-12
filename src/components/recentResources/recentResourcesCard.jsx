import "./recentResources.css"
import { Download, FileText, } from "lucide-react"

function RecentResourcesDisplay({recentRes}){

    return(
        <div className="card">
            <div className="cardLogo">
                <FileText size={20}/>
            </div>
           <div className="cardInfo">
                <h4>{recentRes.title}</h4>
                <span>{recentRes.classOrSemester} .  {recentRes.resourceType} . {recentRes.resourceSize}</span>
           
           </div>
            <h4>{recentRes.resourceFeature}</h4>
            <div className="downloadBtn">
                <Download size={15}/>
            </div>
        </div>
    )

}

export default RecentResourcesDisplay