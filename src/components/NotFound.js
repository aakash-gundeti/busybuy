import React from 'react';
import { Link } from "react-router-dom";
const NotFound = () => {
  return(
    <>
      <div className="d-flex flex-column text-center justify-content-center align-items-center" style={{height: '100vh'}}>
        <h2>OOPs Something went wrong!</h2>
        <Link to="/" className="btn btn-link">Go back to home page</Link>
      </div>
    </>
  )
}

export default NotFound;