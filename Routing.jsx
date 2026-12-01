import React,{createContext, useState} from 'react'
import {Routes,Route} from "react-router-dom"
import Admin from "./src/components/Admin/Admin.jsx"

import ForgotPassword from './src/components/Admin/ForgotPassword.jsx'
import Register from './src/components/Admin/Register.jsx'
import AdminDashboard from './src/components/Admin/AdminDashboard.jsx'




import AddTreatment from './src/components/Admin/AddTreatment.jsx'
import DeleteTreatment from './src/components/Admin/DeleteTreatment.jsx'
import AddSubTreatment from './src/components/Admin/AddSubTreatment.jsx'
import AddLocation from './src/components/Admin/AddLocation.jsx'
import AddDoctor from './src/components/Admin/AddDoctor.jsx'
import EditTreatment from './src/components/Admin/EditTreatment.jsx'
import DeleteSubTreatment from './src/components/Admin/DeleteSubTreatment.jsx'
import EditSubTreatment from './src/components/Admin/EditSubTreatment.jsx'
import DeleteLocation from './src/components/Admin/DeleteLocation.jsx'
import EditLocation from './src/components/Admin/EditLocation.jsx'
import DeleteDoctor from './src/components/Admin/DeleteDoctor.jsx'
import EditDoctor from './src/components/Admin/EditDoctor.jsx'
import Home from './src/components/MainPages/Home.jsx'
import Treatments from './src/components/MainPages/Treatments.jsx'
import SubTreatments from './src/components/MainPages/SubTreatments.jsx'
import Locations from './src/components/MainPages/Locations.jsx'
import ReachUs from './src/components/MainPages/ReachUs.jsx'
import Doctors from './src/components/MainPages/Doctors.jsx'
import BookAppointment from './src/components/Admin/BookAppointment.jsx'
import ReachUsList from './src/components/Admin/ReachUsList.jsx'
import EmergencyList from './src/components/Admin/EmergencyList.jsx'
import AppointmentsList from './src/components/Admin/AppointmentsList.jsx'
import NoPage from './src/components/MainPages/NoPage.jsx'


import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.js"

export const Store=createContext()

const Routing = () => {
    const [username,setUsername]=useState("")
    const [token,setToken]=useState("")
  return (
    <>
   <Store.Provider value={{username,setUsername,token,setToken}}>
     <div className="d-flex flex-column min-vh-100"> 
     
        <Routes>
               
            <Route path='/' Component={Home} />
            <Route path='/treatments' Component={Treatments} />
            <Route path='/subtreatments/:tname/:tid' Component={SubTreatments} />
            <Route path='/locations/:tname/:subtname/:subid' Component={Locations} />
            <Route path='/doctors/:tname/:subtname/:location/:locid' Component={Doctors} />
            <Route path='/reachus' Component={ReachUs} />
            <Route path='/bookappointment' Component={BookAppointment} />
            <Route path='/bookappointment/:trename/:subtrename/:loc/:docName' Component={BookAppointment} />

            <Route path='/admin' Component={Admin} />
            <Route path='/forgotpassword' Component={ForgotPassword} />
            <Route path='/register' Component={Register} />
            
            <Route path='/admindashboard' Component={AdminDashboard} >

                <Route path='' Component={AddTreatment} />
                <Route path='deletetreatment' Component={DeleteTreatment} />
                <Route path='edittreatment/:id' Component={EditTreatment} />
               

                <Route path='addsubtreatment' Component={AddSubTreatment} />
                <Route path='deletesubtreatment' Component={DeleteSubTreatment} />
                <Route path='editsubtreatment/:id' Component={EditSubTreatment} />

                <Route path='addlocation' Component={AddLocation} />
                <Route path='deletelocation' Component={DeleteLocation} />
                <Route path='editlocation/:id' Component={EditLocation} />

                <Route path='adddoctor' Component={AddDoctor} />
                <Route path='deletedoctor' Component={DeleteDoctor} />
                <Route path='editdoctor/:id' Component={EditDoctor} />

                <Route path='reachus' Component={ReachUsList} />
                <Route path='emergency' Component={EmergencyList} />
                <Route path='appointments' Component={AppointmentsList} />
            </Route >

            <Route path="*" Component={NoPage} />
      
           
        </Routes>

       </div> 
    </Store.Provider> 
   
    </>
  )
}

export default Routing