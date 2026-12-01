import React, { useState } from 'react'
import mainStyles from './mainStyles.module.css'
import { Link, useParams } from 'react-router-dom'
import useFetchData from './FetchData'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const Doctors = () => {

    const [expand,setExpand]=useState(false)

    const {tname,subtname,location,locid}=useParams()
    const data=useFetchData(`https://hospital-management-backend-agm3.onrender.com/doctors/?selectedTreatment=${encodeURIComponent(tname)}&selectedSubtreatment=${encodeURIComponent(subtname)}&selectedLocation=${encodeURIComponent(location)}`)
    // console.log(data);


  return (
    <>
    <Header />
    <section className={`${mainStyles.bread} py-2 py-md-3`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <h1 className='mb-0 text-break'>{tname} / {subtname} / {location}</h1>
                </div>
            </div>
        </div>
    </section>

    <section className='mt-4'>
        <div className='container'>
            <div className='row g-3 g-md-4'>
                {data.map(item=>{
                    return(
                        <div className='col-12 col-md-6' key={item.id}>
                            <div className='card h-100 shadow-sm'>
                                    <img src='/images/treatments-image/treatments-background-image.png' 
                                    alt={item.name}
                                    style={{ opacity: 0.4 }} 
                                    className='img-fluid w-100 h-100 object-fit-cover' />
                                    <div className={`p-3 p-md-4 ${mainStyles.doctor}`}>
                                        <h4 className={`text-center text-break`}>{item.name}</h4>
                                        <p className='mb-2'>
                                            <span>Qualification: </span>{item.qualification}
                                        </p>
                                        <p className='mb-2'>
                                            <span>YOE: </span>{item.yoe}
                                        </p>
                                        <div className='d-flex flex-column flex-sm-row justify-content-sm-between gap-2'>
                                            <p className="mb-0 text-break">
                                                <span>Phone: </span>{item.phone}
                                            </p>
                                            <p className="mb-0 text-break">
                                                <span>Email: </span>{item.email}
                                            </p>
                                        </div>
                                        <div className={mainStyles.doctor_description_container}>
                                            <p className={expand?mainStyles.expanded:mainStyles.truncated}
                                            onClick={()=>setExpand(prev=>!prev)}
                                            title={expand?"click to collapse":"click to expand"}>
                                                {item.description}
                                            </p>
                                        </div>
                                        <div className="d-flex justify-content-end mt-3">
                                            <Link to={`/bookappointment/${encodeURIComponent(item.selectedTreatment)}/${encodeURIComponent(item.selectedSubtreatment)}/${encodeURIComponent(item.selectedLocation)}/${encodeURIComponent(item.name)}`}>
                                                
                                                <button className='btn btn-primary' type='button'>Book Appointment</button>
                                                
                                            </Link>
                                        </div>
                                    </div> 
                            </div>
                        </div> 
                    )
                })}

            </div>

        </div>

    </section>
    <Footer />
    </>
  )
}

export default Doctors