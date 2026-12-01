import React, { useContext } from 'react'
import headerStyles from './admin.module.css'
import { Store } from '../../../Routing'
import adminStyles from './admin.module.css'

const Header = () => {
    const {username}=useContext(Store)
  return (
    <>

    <header className={`${adminStyles.header}`}>
       
        <nav
            className="navbar navbar-light p-0"
        >
            <div className="container-fluid d-flex justify-content-between align-items-center px-3">
                <a className="navbar-brand" href="#">
                    <img src='/images/logo.png' alt='logo' className={`img-fluid ${adminStyles.logo_image}`}/>
                </a>
                <a className={`navbar-text me-3 text-break ${adminStyles.username}`}>Hello, {username}</a>
            </div>
        </nav>    
    </header>


    </>
  )
}

export default Header