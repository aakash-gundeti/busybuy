import MainLayout from './components/MainLayout';
import NotFound from './components/NotFound';
import Cart from './pages/Cart';
import Home from './pages/Home';
import Orders from './pages/Orders';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

const routes = [
  {
    path: '/', 
    element: <MainLayout/>,
    errorElement: <NotFound/>,
    children:[
      {
        index: true,
        element: <Home/>
      },
      {
        path: 'signin',
        element: <SignIn/>
      },
      {
        path: 'signup',
        element: <SignUp/>
      },
      {
        path: 'cart',
        element: <Cart/>
      },
      {
        path: 'orders',
        element: <Orders/>
      },
    ]
  }
]

export default routes;