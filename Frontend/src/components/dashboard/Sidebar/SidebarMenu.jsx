import { LayoutGrid, NotepadText, PencilLine, LibraryBig, Heart, Download} from "lucide-react"
function SidebarMenu(){
    return(
        <div className="Options">
           <div className="overView">
                <a href="#"></a>
                <LayoutGrid />  <h3>OverView</h3>
           </div>
           <div className="PYQs">
                <a href="#"></a>
                <NotepadText />  <h3>PYQs</h3>
           </div>
           <div className="Notes">
                <a href="#"></a>
                <PencilLine />  <h3>Notes</h3>
           </div>
           <div className="Books">
                <a href="#"></a>
                <LibraryBig />  <h3>books</h3>
           </div>
           <div className="Favourites">
                <a href="#"></a>
                <Heart />  <h3>Favourites</h3>
           </div>
           <div className="Downloads">
                <a href="#"></a>
                <Download />  <h3>Downloads</h3>
           </div>
        </div>
    )
}
export default SidebarMenu