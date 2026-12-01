import React from 'react'
import {Link} from 'react-router-dom'

import adminStyles from "./admin.module.css"


const AdminSidebar = () => {
  return (
    <>
    <ul className={`list-unstyled mb-0 px-3 py-2 ${adminStyles.sidebar}`}>
        <li className='py-1'>
            <Link to=''>
            Add Treatment
            </Link>
        </li>
        <li className='py-1'>
            <Link to='deletetreatment'>
            Delete Treatment
            </Link>
        </li>
        <li className='py-1'>
            <Link to='addsubtreatment'>
            Add Sub Treatment
            </Link>
        </li>
        <li className='py-1'>
            <Link to='deletesubtreatment'>
            Delete Sub Treatment
            </Link>
        </li>
        <li className='py-1'>
            <Link to='addlocation'>
            Add Location
            </Link>
        </li>
        <li className='py-1'>
            <Link to='deletelocation'>
            Delete Location
            </Link>
        </li>
        <li className='py-1'>
            <Link to='adddoctor'>
            Add Doctor
            </Link>
        </li>
        <li className='py-1'>
            <Link to='deletedoctor'>
            Delete Doctor
            </Link>
        </li>      
        <li className='py-1'>
            <Link to='reachus'>
            Reach Us
            </Link>
        </li> 
        <li className='py-1'>
            <Link to='emergency'>
            Emergency
            </Link>
        </li> 
        <li className='py-1'>
            <Link to='appointments'>
            Appointments
            </Link>
        </li> 
    </ul>
    
    </>
  )
}

export default AdminSidebar