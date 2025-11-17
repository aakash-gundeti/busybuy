import React from 'react';
import { Link } from 'react-router-dom';
import { useLoginContext } from "../contexts/loginContext";

const SignIn = () => {
  const { formData, error, handleEmail, handlePassword, handleSubmit } = useLoginContext();

  return(
    <>
      <div className="container pt-5">
        <div className="row justify-content-center">
          <div className="col-6">
            <h1 className="text-primary">SignIn</h1>
            <form onSubmit={(e) => handleSubmit(e, 'signin')}>
              <div className="form-floating mb-3 has-validation">
                <input 
                  type="email" 
                  className="form-control border-primary border-opacity-25" 
                  id="floatingInput" 
                  value={formData.email}
                  placeholder="name@example.com"
                  onChange={(e) => handleEmail(e.target.value)}
                />
                <label htmlFor="floatingInput">Email address</label>
                <small className="text-danger">{error.email}</small>
              </div>
              <div className="form-floating mb-3">
                <input 
                  type="password" 
                  className="form-control border-primary border-opacity-25" 
                  id="floatingPassword" 
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => handlePassword(e.target.value)}
                />
                <label htmlFor="floatingPassword">Password</label>
                <small className="text-danger">{error.password}</small>
              </div>
              <button className="btn btn-primary btn-lg w-100 mb-3">
                SignIn
              </button>
              <div>
                Create an Account?&nbsp;
                <Link to="/signup" className="text-decoration-none text-center">
                  SignUp
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default SignIn