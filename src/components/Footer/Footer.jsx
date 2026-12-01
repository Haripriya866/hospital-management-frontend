import React from 'react'
import footerStyles from "./footer.module.css"
import useFetchData from '../MainPages/FetchData'

const Footer = () => {
    const data=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")
    const topFive=data.slice(0,5)
  return (
    <>
    <footer >
        <div className='container'>
            <div className={`row py-4 ${footerStyles.top_footer}`}>
                   
                        <div className='col-12 col-sm-6 col-lg-3 mb-4 mb-lg-0'>
                            <h3>About Us</h3>
                            <p>Where care feels effortless.</p>
                            <p>AEGISCURA Hospital is a patient-friendly healthcare system that helps people find the right treatment, doctor, and location with ease, making care feel simple, supportive, and reassuring.</p>
                        </div>
                        <div className='col-12 col-sm-6 col-lg-3 mb-4 mb-lg-0'>
                            <h3>Treatments</h3>
                            <ul className='ps-3 mb-0'>
                                {topFive.map(item=>{
                                    return(
                                        <li key={item.id}>{item.treatment}</li>
                                    )
                                })}
                            </ul> 
                        </div>
                        <div className="col-12 col-sm-6 col-lg-3 mb-4 mb-lg-0">
                                <h3>Reach Us</h3>
                                <ul className="ps-3 mb-0">
                                    <li>17, Road No. 12,</li>
                                    <li>Banjara Hills,</li>
                                    <li>Hyderabad, Telangana 500034,</li>
                                    <li>India</li>
                                </ul>
                        </div>
                        <div className='col-12 col-sm-6 col-lg-3 mb-4 mb-lg-0'>
                            <h3>Contact Us</h3>
                            <ul className="ps-3 mb-0">
                                <li><span>Phone: </span>+91 98765 43210</li>
                                <li><span>Email: </span>haripriya@gmail.com</li>
                            </ul>

                        </div>

            </div>       
        </div>
        <div className='container-fluid'>
            <div className='row'>
                <div className={`col-12 ${footerStyles.bottom_footer}`}>
                   <div className='row g-2 d-flex justify-content-between align-items-center text-center text-md-start'>
                         <div className='col-12 col-md-6'>
                            <p className='mb-0'>&copy; 2026 AEGISCURA HMS</p>
                        </div>
                        <div className='col-12 col-md-6'>
                             <p className='mb-0'>Designed by <a href="#" target="_blank" rel="noopener noreferrer">AEGISCURA HMS</a></p>
                        </div>
                   </div>

                </div>

            </div>
          
        </div>
    </footer>
    </>
  )
}

export default Footer

