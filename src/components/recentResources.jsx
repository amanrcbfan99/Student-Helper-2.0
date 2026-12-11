


function RecentResources(){
    return (
        <>
             <section className="panel">
          <div className="panel-header">
            <h2>Recent resources</h2>
            <a href="#">View all</a>
          </div>

          <div className="resource">
            <div className="file-type blue">PYQ</div>
            <div className="resource-info">
              <h3>Data Structures Question Paper 2025</h3>
              <p>Semester 3 · PDF · 1.2 MB</p>
            </div>
            <span className="tag">New</span>
            <a href="#" className="icon-btn" aria-label="Download Data Structures paper">
              <svg className="icon" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
            </a>
          </div>

          <div className="resource">
            <div className="file-type yellow">NOTE</div>
            <div className="resource-info">
              <h3>Operating Systems: Process Scheduling</h3>
              <p>Semester 4 · PDF · 3.4 MB</p>
            </div>
            <span className="tag">Popular</span>
            <a href="#" className="icon-btn" aria-label="Download Operating Systems notes">
              <svg className="icon" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
            </a>
          </div>

          <div className="resource">
            <div className="file-type grey">BOOK</div>
            <div className="resource-info">
              <h3>Computer Networks Handbook</h3>
              <p>Semester 4 · PDF · 8.1 MB</p>
            </div>
            <span className="tag">Updated</span>
            <a href="#" className="icon-btn" aria-label="Download Computer Networks handbook">
              <svg className="icon" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
            </a>
          </div>

          <div className="resource">
            <div className="file-type blue">PYQ</div>
            <div className="resource-info">
              <h3>Web Technology Question Paper 2024</h3>
              <p>Semester 5 · PDF · 900 KB</p>
            </div>
            <span className="tag">Solved</span>
            <a href="#" className="icon-btn" aria-label="Download Web Technology paper">
              <svg className="icon" viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
            </a>
          </div>
        </section>
        </>
    )
}

export default RecentResources