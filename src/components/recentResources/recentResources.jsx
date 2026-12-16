import { Download, Key, FileText, } from "lucide-react"
import RecentResourcesDisplay from "./recentResourcesCard"

function RecentResources(){
    const recentActivity=[
        {
            id : 1,
            title : "DSA",
            classOrSemester : "3rd sem",
            resourceType : "PDF",
            resourceSize : "4.3 MB",
            icon : FileText,
            resourceFeature : "New"

        },
        {
            id : 2,
            title : "C++",
            classOrSemester : "4th sem",
            resourceType : "PDF",
            resourceSize : "2 MB",
            icon : FileText,
            resourceFeature : "Popular"
        },
        {
            id : 3,
            title : "Applied Physics 1",
            classOrSemester : "1st sem",
            resourceType : "PDF",
            resourceSize : "6 MB",
            icon : FileText,
            resourceFeature : "Popular"
        },
        {
            id : 4,
            title : "Applied Mathematics 2nd",
            classOrSemester : "2nd sem",
            resourceType : "PDF",
            resourceSize : "2 MB",
            icon : FileText,
            resourceFeature : "Popular"
        }
    ]
    return(

        <section className="panel">
            <div className="panelHeader">
                <h2>Recent Resources</h2>
                <a href="#">View All</a>
            </div>
            <div className="resourceList">
                {recentActivity.map(resourceData=>(
                    < RecentResourcesDisplay recentRes={resourceData} key={resourceData.id} />
                ))}
            </div>
            
        </section>
       

    )
}
export default RecentResources