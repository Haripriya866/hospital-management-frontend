import React from 'react'
import {Link, useParams} from 'react-router-dom'
import mainStyles from "./mainStyles.module.css"
import useFetchData from './FetchData'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const Locations = () => {
    const {tname,subtname,subid}=useParams()

    const data=useFetchData(`https://hospital-management-backend-agm3.onrender.com/locations/?selectedTreatment=${encodeURIComponent(tname)}&selectedSubtreatment=${encodeURIComponent(subtname)}`)
    console.log(data)

    const subtreatmentsData=useFetchData("https://hospital-management-backend-agm3.onrender.com/subtreatments")
    const subtreatmentList=subtreatmentsData.filter(item=>item.id===subid)

  return (
    <>
    <Header />
    <section className={`${mainStyles.bread} py-2 py-md-3`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <h1 className='mb-0 text-break'>{tname} / {subtname}</h1>
                </div>
            </div>
        </div>
    </section>
    <section className={`${mainStyles.desc} my-4 ${mainStyles.bx_shadow}`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <p className='mb-0'>{subtreatmentList && subtreatmentList.length>0 ? subtreatmentList[0].description:""}</p>
                </div>
                
            </div>
        </div>
    </section>

    <section className="my-4">
        <div className='container'>
            <div className='row g-3 g-md-4'>
                {data.map(item=>{
                    return(
                        <div className='"col-12 col-sm-6 col-lg-4' key={item.id} >
                            <Link to={`/doctors/${encodeURIComponent(item.selectedTreatment)}/${encodeURIComponent(item.selectedSubtreatment)}/${encodeURIComponent(item.location)}/${item.id}`}>
                                <div className='card h-100 shadow-sm'>
                                    <div className='card-body p-0'>
                                        <img src='/images/treatments-image/treatments-background-image.png' 
                                        alt={item.location} 
                                        style={{ opacity: 0.4 }} 
                                        className='img-fluid w-100 h-100 object-fit-cover' />
                                        <div className='card-img-overlay d-flex align-items-center justify-content-center p-3'>
                                            <h4 className='text-center mb-0'>{item.location}</h4>
                                        </div>
                                    </div>
                                </div>
                            </Link>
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

export default Locations