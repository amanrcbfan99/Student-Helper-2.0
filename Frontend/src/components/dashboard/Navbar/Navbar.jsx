import NavItems from "./NavItems"
import "./Navbar.css"
function Navbar(){

    const user={
        nickName : "Aman",
        education : "IT Diploma",
        profilePicture : ""
    }
    return(
        <section>
            <NavItems userData={user} />
        </section>
    )
}
export default Navbar