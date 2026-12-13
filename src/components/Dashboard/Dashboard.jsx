import Sidebar from '../sideBar/sidebar';
import Navbar from '../Navbar/navbar';
import './Dashboard.css'
import Welcome from '../Welcome/welcome';
import Statistics from '../statistics/statCard';
import RecentResources from '../recentResources/recentResources';
import Recommended from '../Recomendation/recomendation';
import HomePage from '../homePage';

function Dashboard() {
    return (
        
  <div className="dashboard">

        <Sidebar/>

    {/* <!-- Main area --> */}
    <main className="main">

        <Navbar/>

      {/* <!-- Welcome --> */}
      
        <Welcome/>

      {/* <!-- Statistics --> */}
     
        <Statistics/>

      {/* <!-- Content --> */}
      
      <div className="content">

        {/* <!-- Recent resources --> */}
       
       <RecentResources/>

        {/* <!-- Recommended --> */}

        <Recommended/>
        
      </div>
    </main>
  </div>
)
}

export default Dashboard;


