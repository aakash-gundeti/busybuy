import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import React from 'react';
import { Link } from 'react-router-dom';
import { useLoginContext } from '../contexts/loginContext';

const Navbar = () => {
  const { isLogged, handleLogout } = useLoginContext();
  return(
    <>
      <nav className="navbar navbar-light bg-primary bg-opacity-25">
        <div className="container">
          <Link to="/" className="navbar-brand text-primary">
            <StorefrontIcon className="mr-2 mb-1 "/> Busy Buy
          </Link>
          <div className="d-flex">
            <Link to="/" className="text-decoration-none me-4"><HomeFilledIcon className="mb-1"/> Home</Link>
            {
              isLogged ? (
                <>
                  <Link to="/orders" className="text-decoration-none me-4">
                    <ShoppingBasketIcon className="mb-1"/> My Orders
                  </Link>
                  <Link to="/cart" className="text-decoration-none me-4">
                    <ShoppingCartIcon className="mb-1"/> Cart
                  </Link>
                  <Link to="/" className="text-decoration-none" onClick={handleLogout}>
                    <LogoutIcon className="mb-1"/> Logout
                  </Link>
                </>
              ) : (
                <Link to="/signin" className="text-decoration-none"><LoginIcon className="mb-1"/> SignIn</Link>
              )
            }
          </div>
        </div>
      </nav>

    </>
  )
}

export default Navbar;