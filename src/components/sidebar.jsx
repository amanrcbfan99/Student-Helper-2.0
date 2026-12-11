
function Sidebar(){
    return(
        <>
    {/* <!-- Sidebar --> */}
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark">SH</div>
        <div>
          <h2>Student Helper</h2>
          <span>Version 2.0</span>
        </div>
      </div>

      <p className="menu-title">Menu</p>
      <nav className="menu">
        <a href="#" className="menu-link active">
          <svg className="icon" viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></svg>
          <span>Overview</span>
        </a>
        <a href="#" className="menu-link">
          <svg className="icon" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7" /></svg>
          <span>PYQs</span>
        </a>
        <a href="#" className="menu-link">
          <svg className="icon" viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" /></svg>
          <span>Notes</span>
        </a>
        <a href="#" className="menu-link">
          <svg className="icon" viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h14v15H6a2 2 0 00-2 2zM4 20a1 1 0 001 1h15v-3" /></svg>
          <span>Books</span>
        </a>
        <a href="#" className="menu-link">
          <svg className="icon" viewBox="0 0 24 24"><path d="M12 20l-7-7a4.5 4.5 0 017-6 4.5 4.5 0 017 6z" /></svg>
          <span>Favourites</span>
        </a>
        <a href="#" className="menu-link">
          <svg className="icon" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
          <span>Downloads</span>
        </a>
      </nav>

      <div className="help-card">
        <h3>Share your notes</h3>
        <p>Help your classNamemates by uploading study material.</p>
        <a href="#" className="btn btn-primary">Upload now</a>
      </div>
    </aside>
        </>
    )
}

export default Sidebar
