
function Statistics(){
    return(
        <>
             <section className="stats">
        <div className="stat-card">
          <div className="stat-icon blue">
            <svg className="icon" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7" /></svg>
          </div>
          <div>
            <p>PYQ Papers</p>
            <h2>480</h2>
            <span>+24 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon yellow">
            <svg className="icon" viewBox="0 0 24 24"><path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" /></svg>
          </div>
          <div>
            <p>Study Notes</p>
            <h2>1,250</h2>
            <span>+86 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon grey">
            <svg className="icon" viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h14v15H6a2 2 0 00-2 2zM4 20a1 1 0 001 1h15v-3" /></svg>
          </div>
          <div>
            <p>Books</p>
            <h2>320</h2>
            <span>+12 this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <svg className="icon" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
          </div>
          <div>
            <p>My Downloads</p>
            <h2>38</h2>
            <span>5 this week</span>
          </div>
        </div>
      </section>
        </>
    )
}

export default Statistics