import React from 'react';
import { Link } from 'react-router-dom';
import { useLoginContext } from '../contexts/loginContext';

const SignUp = () => {
  const { formData, error, handleSubmit, handleName, handleEmail, handlePassword } = useLoginContext();

  return(
    <>
      <div className="container pt-5">
        <div className="row justify-content-center">
          <div className="col-6">
            <h1 className="text-primary">SignUp</h1>
            <form onSubmit={(e) => handleSubmit(e, 'signup')}>
              <div className="form-floating mb-3">
                <input 
                  type="text" 
                  className="form-control border-primary border-opacity-25" 
                  id="floatingInput" 
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => handleName(e.target.value)}
                />
                <label for="floatingInput">Enter Name</label>
                <small className="text-danger">{error.name}</small>
              </div>
              <div className="form-floating mb-3">
                <input 
                  type="email" 
                  className="form-control border-primary border-opacity-25" 
                  id="floatingInput" 
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => handleEmail(e.target.value)}
                />
                <label for="floatingInput">Email address</label>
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
                <label for="floatingPassword">Password</label>
                <small className="text-danger">{error.password}</small>
              </div>
              <button className="btn btn-primary btn-lg w-100 mb-3">
                SignUp
              </button>
              <div>
                Already have an account?&nbsp;
                <Link to="/signin" className="text-decoration-none">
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

export default SignUp