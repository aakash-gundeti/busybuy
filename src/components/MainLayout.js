import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoginContext from '../contexts/loginContext';
import ProductContext from '../contexts/productContext';

const MainLayout = () => {
  return (
    <>
      <LoginContext>
        <ProductContext>
          <Navbar />
          <Outlet />
        </ProductContext>
      </LoginContext>
    </>
  );
};

export default MainLayout;
