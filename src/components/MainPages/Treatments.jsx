import React from 'react'
import mainStyles from "./mainStyles.module.css"
import useFetchData from './FetchData'
import { Link } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const Treatments = () => {
  const data=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")
  return (
    <>
    <Header />
    <section className={`${mainStyles.bread} py-2 py-md-3`}>
      <div className='container'>
        <div className='row'>
          <div className='col-12'>
            <h1 className="mb-0">Treatments</h1>
          </div>
        </div>
      </div>
    </section>

    <section className={`my-4 my-md-5 ${mainStyles.treatment}`}>
      <div className='container'>
        <div className='row g-3 g-md-4'>
          {data.map(item=>{
            return(
              <div className='col-12 col-sm-6 col-lg-4' key={item.id}>
                <Link to={`/subtreatments/${encodeURIComponent(item.treatment)}/${encodeURIComponent(item.id)}`}>
                  <div className='card'>
                    <div className='card-body p-0'>
                      <img src='images/treatments-image/treatments-background-image.png' 
                      style={{ opacity: 0.4 }} 
                      alt={item.treatment}
                      className='img-fluid w-100 h-100 object-fit-cover' />
                      <div className='card-img-overlay d-flex align-items-center justify-content-center p-3'>
                        <h4 className="text-center mb-0">{item.treatment}</h4>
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

export default Treatments