import React from 'react'
import {NavLink} from "react-router-dom"

import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import headerStyles from "./header.module.css"


const Header = () => {
    let navStyles=({isActive})=>{
        return(
            {
                color:isActive?"red":"#4f54e8"
            }
        )

    }
  return (
    <>
    <header>
        <nav
            className="navbar navbar-expand-md navbar-light p-0"
        >
            <div className="container">
                <NavLink className="navbar-brand" to='/'>
                    <img src="/images/logo.png" alt="logo" className={`img-fluid ${headerStyles.logo_image}`} />
                </NavLink>
                <button
                    className="navbar-toggler d-lg-none"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapsibleNavId"
                    aria-controls="collapsibleNavId"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="collapsibleNavId">
                    <ul className="navbar-nav ms-auto mt-2 mt-md-0 gap-2 gap-lg-3">
                        <li className="nav-item">
                            <NavLink className={`nav-link ${headerStyles.navigation_link}`} to="/" style={navStyles}>Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={`nav-link ${headerStyles.navigation_link}`} to="/treatments" style={navStyles}>Treatments</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={`nav-link ${headerStyles.navigation_link}`} to="/bookappointment" style={navStyles}>Book Appointment</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={`nav-link ${headerStyles.navigation_link}`} to="/reachus" style={navStyles}>Reach Us</NavLink>
                        </li>                      
                    </ul>            
                </div>
            </div>
        </nav>
        
        
    </header>
    </>
  )
}

export default Header