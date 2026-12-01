import React, { useContext } from 'react'
import Header from "../Header/Header.jsx"
import Footer from "../Footer/Footer.jsx"
import mainStyles from "./mainStyles.module.css"
import useFetchData from './FetchData.jsx'

import Emergecy from './Emergecy.jsx'


const Home = () => {
    

    const data=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")

  return (
    <>
    <Header />
  
    <section className="container-fluid p-0">
       
        <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
            <ol className="carousel-indicators">
                <li
                    data-bs-target="#carouselId"
                    data-bs-slide-to="0"
                    className="active"
                    aria-current="true"
                    aria-label="First slide"
                ></li>
                <li
                    data-bs-target="#carouselId"
                    data-bs-slide-to="1"
                    aria-label="Second slide"
                ></li>
                <li
                    data-bs-target="#carouselId"
                    data-bs-slide-to="2"
                    aria-label="Third slide"
                ></li>
            </ol>
            <div className="carousel-inner" role="listbox">
                <div className="carousel-item active">
                    <div className="ratio ratio-16x9"> 
                    <img
                        src="images/banner/banner-image-2.png"
                        className={`img-fluid w-100 d-block ${mainStyles.home_banner_img}`}
                        alt="First slide"
                    />
                    </div>
                    
                </div>
                <div className="carousel-item">
                    <div className="ratio ratio-16x9"> 
                    <img
                        src="images/banner/banner-image-1.jpg"
                        className={`img-fluid w-100 d-block ${mainStyles.home_banner_img}`}
                        alt="Second slide"
                       
                    />
                    </div>
                </div>
                <div className="carousel-item">
                    <div className="ratio ratio-16x9"> 
                    <img
                        src="images/banner/banner-image-3.png"
                        className={`img-fluid w-100 d-block ${mainStyles.home_banner_img}`}
                        alt="Third slide"
                       
                    />
                    </div>
                </div>
            </div>
            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselId"
                data-bs-slide="prev"
            >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselId"
                data-bs-slide="next"
            >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
        
        
    </section>
   
    <section className={`my-4 my-md-5 ${mainStyles.treatments_section}`}>
        <h2 className="px-3">Treatments</h2>
        <div className='container'>
            <div className='row g-2 g-md-3'>
                <div className='col-12'>
                    <ul className="d-flex flex-wrap justify-content-center p-0 m-0">
                        {data.map(item=>{
                            return(
                                    <li key={item.id}>{item.treatment}</li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <section className={`my-4 py-4 py-md-5 ${mainStyles.aboutus_section}`}>
        <div className='container'>
            <div className='row g-4 align-items-center'>
                <div className={`col-12 col-md-6 ${mainStyles.image_overlap}`}>
                    <img src='images/about-us/about-us-image-1.png' alt='image-1' className={`img-fluid ${mainStyles.img_one}`} />
                    <img src='images/about-us/about-us-image-2.png' alt='image-2' className={`img-fluid ${mainStyles.img_two}`} />

                </div>
                <div className='col-md-6'>
                    <h3>About Us</h3>
                    <p>Where care feels effortless.</p>
                    <p>AEGISCURA Hospital is a patient-friendly healthcare system that helps people find the right treatment, doctor, and location with ease, making care feel simple, supportive, and reassuring</p>
                    <p>AEGISCURA Hospital is designed to make your healthcare journey easier from the very beginning. With simple access to treatments, trusted doctors, and convenient locations, we help you find the care you need without confusion or unnecessary stress.</p>
                    <p>Our goal is to create a supportive and patient-friendly experience where technology and compassion work together. At AEGISCURA Hospital, every detail is built around your comfort, confidence, and well-being—because <span className={mainStyles.aboutus_span}>where care feels effortless, healing feels closer.</span></p>
                </div>

            </div>

        </div>

    </section>

    <section className={`mt-2 ${mainStyles.whychooseus}`}>
        <div className='container'>
            <div className='row g-3 g-md-4'>
                <div className='col-12 col-md-6'>
                    <div className={`d-flex flex-column p-3 ${mainStyles.bx_shadow}`}>
                        <img src='images/why-choose-us/clock-image.png' alt='whychooseus-img' className={`img-fluid ${mainStyles.whychooseus_img}`} />
                        <div className={`${mainStyles.whychooseus_content} mt-3 mt-sm-0 ms-sm-3`}>
                            <h4>24/7 Healthcare Support</h4>
                            <p>Our dedicated healthcare team is available 24 hours a day, 7 days a week, providing timely assistance and support whenever you need it. Your health and well-being are always our priority.</p>
                        </div>

                    </div>

                </div>
                <div className='col-12 col-md-6'>
                    <div className={`d-flex flex-column p-3 ${mainStyles.bx_shadow}`}>
                        <img src='images/why-choose-us/clock-image.png' alt='whychooseus-img' className={`img-fluid ${mainStyles.whychooseus_img}`} />
                        <div className={`${mainStyles.whychooseus_content} mt-3 mt-sm-0 ms-sm-3`}>
                            <h4>24/7 Healthcare Support</h4>
                            <p>Our dedicated healthcare team is available 24 hours a day, 7 days a week, providing timely assistance and support whenever you need it. Your health and well-being are always our priority.</p>
                        </div>

                    </div>

                </div>
                <div className='col-12 col-md-6'>
                    <div className={`d-flex flex-column p-3 ${mainStyles.bx_shadow}`}>
                        <img src='images/why-choose-us/clock-image.png' alt='whychooseus-img' className={`img-fluid ${mainStyles.whychooseus_img}`} />
                        <div className={`${mainStyles.whychooseus_content} mt-3 mt-sm-0 ms-sm-3`}>
                            <h4>24/7 Healthcare Support</h4>
                            <p>Our dedicated healthcare team is available 24 hours a day, 7 days a week, providing timely assistance and support whenever you need it. Your health and well-being are always our priority.</p>
                        </div>

                    </div>

                </div>
                <div className='col-12 col-md-6'>
                    <div className={`d-flex flex-column p-3 ${mainStyles.bx_shadow}`}>
                        <img src='images/why-choose-us/clock-image.png' alt='whychooseus-img' className={`img-fluid ${mainStyles.whychooseus_img}`} />
                        <div className={`${mainStyles.whychooseus_content} mt-3 mt-sm-0 ms-sm-3`}>
                            <h4>24/7 Healthcare Support</h4>
                            <p>Our dedicated healthcare team is available 24 hours a day, 7 days a week, providing timely assistance and support whenever you need it. Your health and well-being are always our priority.</p>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    </section>

    <Emergecy />

    <Footer />
    </>
  )
}

export default Home