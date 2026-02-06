import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout =()=>{
    localStorage.removeItem("token");
    navigate("/")
  }


  return (
<nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top w-100">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Contact App</a>
    
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
      aria-controls="navbarNav"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
         <Link to="/" className="nav-link active" href="#">SIGNUP</Link>
        </li>
        <li className="nav-item">
         <Link to="/login" className="nav-link" href="#">LOGIN</Link>
        </li>
        <li className="nav-item">
         <Link to="/contact" className="nav-link" href="#">CONTACT</Link>
        </li>
        <li className="nav-item">
          <button onClick={handleLogout}>LOGOUT</button>
        </li>
      </ul>
    </div>
  </div>
</nav>

  )
}

export default Navbar