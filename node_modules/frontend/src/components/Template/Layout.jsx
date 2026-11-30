import './Layout.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import { useState } from 'react';

export default function Layout({ title, children }) {
  const [isSideBarOpen, setSideBar] = useState(true);

  function toggleSideBar() {
    setSideBar(!isSideBarOpen);
  }

  return (
    <div className='flex'>
      <Sidebar isOpen={isSideBarOpen} />
      <div className='flex-1'>
        <Header title={title} isBarOpen={toggleSideBar} />
        {children}
        <Footer />
      </div>
    </div>
  );

}