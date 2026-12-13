import SidebarShow from "./sidebarShow"
import "./sidebar.css"
function Sidebar(){
    return (
        <section>
            <div className="AboutApp">
                <div className="logo">

                </div>
                <div className="title">
                    <h2>Student Helper</h2>
                    <span>Version 1.0</span>
                </div>
            </div>
            <div className="menu">Menu</div>
            <SidebarShow />
        </section>
    )
}
export default Sidebar