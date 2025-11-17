import { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import './App.css';
import routes from './routes';

function App() {
  const router = createBrowserRouter(routes)
  useEffect(() => {
    document.title = "BuyBusy"
  }, [])
  return (
    <>
      <ToastContainer />
      <RouterProvider router={router}/>
    </>
  );
}

export default App;
