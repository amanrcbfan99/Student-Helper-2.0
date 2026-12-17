import { Search, Bell, CircleUser } from "lucide-react"

function NavItems({userData}){
    return (
        
        <>
            <div className="searchBar">
                <Search size={22}></Search>
                <input type="text" placeholder="Search PYQs, Notes, Books..."/>
            </div>

            <div className="notificationIcon">
                <Bell size={25} strokeWidth={2} />
            </div>

            <div className="profile">
                <div className="profilePicture">
                    {
                        userData.profilePicture? <div className="profilePic">{userData.profilePicture}</div>:<CircleUser size={30} strokeWidth={1.5}/>
                    }
                </div>
                <div className="profileData">
                    <h4>{userData.nickName}</h4>
                    <span>{userData.education}</span>
                </div>
            </div>
        </>
    )
}
export default NavItems