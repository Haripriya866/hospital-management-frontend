import React from 'react'
import mainStyles from "./mainStyles.module.css"
import useFetchData from './FetchData'
import { Link, useParams } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const SubTreatments = () => {

    const {tname,tid}=useParams()

    const data=useFetchData(`https://hospital-management-backend-agm3.onrender.com/subtreatments/?selectedTreatment=${encodeURIComponent(tname)}`)
    // console.log(data)
    const treatmentsData=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")
    const treatmentList=treatmentsData.filter(item=>item.id===tid)
    console.log(treatmentList)
    

  return (
    <>
    <Header />
    <section className={`${mainStyles.bread} py-2 py-md-3`}>
          <div className='container'>
            <div className='row'>
              <div className='col-12'>
                <h1 className="mb-0 text-break">{tname}</h1>
              </div>
            </div>
          </div>
    </section>
    
    <section className={`${mainStyles.desc} my-4 ${mainStyles.bx_shadow}`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <p className='mb-0'>{treatmentList && treatmentList.length>0 ? treatmentList[0].description:""}</p>
                </div>
                
            </div>
        </div>
    </section> 

     <section className="my-4">
        <div className='container'>
            <div className='row g-3 g-md-4'>
                {data.map(item=>{
                    return(
                        <div key={item.id} className='col-12 col-sm-6 col-lg-4'>
                            <Link to={`/locations/${encodeURIComponent(item.selectedTreatment)}/${encodeURIComponent(item.subtreatment)}/${item.id}`}>
                                <div className='card h-100 shadow-sm'>
                                    <div className='card-body p-0'>
                                        <img src='/images/treatments-image/treatments-background-image.png' 
                                        style={{ opacity: 0.4 }} 
                                        alt={item.subtreatment}
                                        className='img-fluid w-100 h-100 object-fit-cover' />
                                        <div className='card-img-overlay d-flex align-items-center justify-content-center p-3"'>
                                            <h4 className='text-center mb-0'>{item.subtreatment}</h4>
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

export default SubTreatments