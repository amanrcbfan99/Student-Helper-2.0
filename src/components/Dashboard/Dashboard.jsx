import Sidebar from '../sidebar';
import Navbar from '../navbar';
import './Dashboard.css'
import Welcome from '../welcome';
import Statistics from '../statistics';
import RecentResources from '../recentResources';
import Recommended from '../recomended';

function Dashboard() {
    return (
        <body>
  <div class="dashboard">

        <Sidebar/>

    {/* <!-- Main area --> */}
    <main class="main">

        <Navbar/>

      {/* <!-- Welcome --> */}
      
        <Welcome/>

      {/* <!-- Statistics --> */}
     
        <Statistics/>

      {/* <!-- Content --> */}
      
      <div class="content">

        {/* <!-- Recent resources --> */}
       
       <RecentResources/>

        {/* <!-- Recommended --> */}

        <Recommended/>
        
      </div>
    </main>
  </div>
</body>)
}

export default Dashboard;


