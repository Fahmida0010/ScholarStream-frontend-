import React from 'react'
import { Outlet } from 'react-router';
import Navbar from '../components/Shared/Navbar/Navbar';
import Footer from '../components/Shared/Footer/Footer';
import AIChatbot from '../components/Shared/AIChatbot/AIChatbot';

const MainLayout = () => {
  return (
    <div>
 <Navbar></Navbar>
<Outlet></Outlet>
<Footer></Footer>
<AIChatbot/>
    </div>
  );
};

export default MainLayout;
