import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Navbar from '../../components/dashboard/Navbar/Navbar';
import './Dashboard.css'
import Welcome from '../../components/dashboard/Welcome/Welcome';
import Statistics from '../../components/dashboard/Statistics/Statistics';
import RecentResources from '../../components/dashboard/RecentResources/RecentResources';
import Recommended from '../../components/dashboard/Recommendations/Recommendations';
import axios from 'axios';
import { useState, useEffect } from 'react';

function Dashboard() {
  const [user, setUser]=useState(null)

  useEffect(()=>{
        
        async function fetchUser(){
            const response = await axios.get("http://localhost:3000/user/me", {
            withCredentials : true
        })
            setUser(response.data.userData)
        }
        fetchUser()

    },[])
    return (
        
  <div className="dashboard">

        <Sidebar />

    {/* <!-- Main area --> */}
    <main className="main">

        <Navbar user={user}/>

      {/* <!-- Welcome --> */}
      
        <Welcome user={user}/>

      {/* <!-- Statistics --> */}
     
        <Statistics user={user}/>

      {/* <!-- Content --> */}
      
      <div className="content">

        {/* <!-- Recent resources --> */}
       
       <RecentResources user={user}/>

        {/* <!-- Recommended --> */}

        <Recommended user={user}/>
        
      </div>
    </main>
  </div>
)
}

export default Dashboard;


