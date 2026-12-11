function Navbar(){
    return(
        <>
            {/* <!-- Top navbar --> */}
      <header className="topbar">
        <div className="mobile-logo">SH</div>

        <div className="search">
          <svg className="icon" viewBox="0 0 24 24"><path d="M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4" /></svg>
          <input type="search" placeholder="Search PYQs, notes, books..." aria-label="Search resources" />
        </div>

        <div className="topbar-right">
          <button className="notify" aria-label="Notifications">
            <svg className="icon" viewBox="0 0 24 24"><path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4" /></svg>
            <span className="notify-dot"></span>
          </button>

          <div className="profile">
            <div className="avatar">AK</div>
            <div className="profile-info">
              <strong>Aman Kashyap</strong>
              <span>IT Diploma</span>
            </div>
          </div>
        </div>
      </header>

        </>
    )
}
export default Navbar