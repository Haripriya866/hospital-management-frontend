import React, { useContext } from 'react'
import adminStyles from './admin.module.css'
import Header from './Header'
import AdminSidebar from './AdminSidebar'
import Footer from './Footer'

import { Navigate, Outlet } from 'react-router-dom'
import { Store } from '../../../Routing'



const AdminDashboard = () => {
    const {token}=useContext(Store)
    if(!token){
        return <Navigate to='/admin' />
    }
    
  return (
    <>

    <section className={adminStyles.admin}>
      <div className="container-fluid p-0">
        <div className="row g-0"> 

         
          <div className="col-12 col-lg-3 col-xl-2"> 

           
            <div className="d-lg-none p-2" style={{ backgroundColor: '#4f54e8' }}> 
              <button
                className="btn btn-light"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#adminSidebar"
                aria-controls="adminSidebar"
                aria-expanded="false"
                aria-label="Toggle sidebar"
              >
                <i className="fa-solid fa-bars"></i> Menu
              </button>
            </div>

           
            <div className="collapse d-lg-block" id="adminSidebar">
              <AdminSidebar />
            </div>
          </div>

          <div className="col-12 col-lg-9 col-xl-10"> 
            <Header />
            <div className="px-2 px-md-3 pb-4">
              <Outlet />
            </div>
            <Footer />
          </div>

        </div>
      </div>
    </section>
    </>
  )
}

export default AdminDashboard