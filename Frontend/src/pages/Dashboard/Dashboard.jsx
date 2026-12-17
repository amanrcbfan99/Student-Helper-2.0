import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Navbar from '../../components/dashboard/Navbar/Navbar';
import './Dashboard.css'
import Welcome from '../../components/dashboard/Welcome/Welcome';
import Statistics from '../../components/dashboard/Statistics/Statistics';
import RecentResources from '../../components/dashboard/RecentResources/RecentResources';
import Recommended from '../../components/dashboard/Recommendations/Recommendations';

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


