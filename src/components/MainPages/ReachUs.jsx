import React,{useState} from 'react'
import mainStyles from "./mainStyles.module.css"
import axios from 'axios';
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const ReachUs = () => {
    const [data,setData]=useState({
        name:'',
        email:'',
        phone:'',
        subject:'',
        message:''
    })
    const {name,email,phone,subject,message}=data;
    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData({
            ...data,
            [name]:value
        })
    }
    const addData=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/reachus",data)
            alert("Data added succ...")
            setData({
                name:'',
                email:'',
                phone:'',
                subject:'',
                message:''
            })

        }
        catch(error){
            console.error("Error adding data.")
        }
    }

  return (
    <>
    <Header />
    <section className={`${mainStyles.bread} py-4 py-md-5`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <h1 className='mb-0'>Reach Us</h1>
                </div>

            </div>

        </div>

    </section>

    <section className={`my-2 ${mainStyles.reachus}`}>
        <div className='container'>
            <div className='row g-3 g-md-4'>
                <div className={`col-12 col-md-4`}>
                    <div className={`p-3 p-md-4 h-100 ${mainStyles.bx_shadow}`}>
                        <h3>Opening Hours</h3>
                    <ul>
                        <li>Monday – Saturday: 8:00 AM – 9:00 PM</li>
                        <li>Sunday: 9:00 AM – 2:00 PM</li>
                        <li>Emergency: 24/7</li>
                    </ul>
                    </div>
                </div>
                <div className={`col-12 col-md-4`}>
                    <div className={`p-3 p-md-4 h-100 ${mainStyles.bx_shadow}`}>
                    <h3>Reach Us</h3>
                    <ul>
                        <li>17, Road No. 12,</li>
                        <li>Banjara Hills,</li>
                        <li>Hyderabad, Telangana 500034,</li>
                        <li>India</li>
                    </ul>
                    </div>
                </div>
                <div className={`col-12 col-md-4`}>
                    <div className={`p-3 p-md-4 h-100 ${mainStyles.bx_shadow}`}>
                    <h3>Contact Us</h3>
                    <ul>
                        <li><span>Phone: </span>+91 98765 43210</li>
                        <li><span>Email: </span>haripriya@gmail.com</li>
                    </ul>
                    </div>
                </div>

            </div>

        </div>
    </section>

    <section className={`${mainStyles.reachus} my-4`}>
        <div className='container'>
            <div className='row justify-content-center'>
                <div className='col-12 col-md-10 col-lg-7'>
                    <div className={`p-3 p-md-4 ${mainStyles.bx_shadow}`}>
                        <form>
                        <div className='mb-3'>
                            <input type='text' 
                            className='form-control' 
                            placeholder='Name' 
                            name='name' 
                            value={name} 
                            onChange={changeHandler} />
                        </div>
                        <div className='mb-3'>
                            <input type='text' 
                            className='form-control' 
                            placeholder='Email' 
                            name='email' 
                            value={email} 
                            onChange={changeHandler} />
                        </div>
                        <div className='mb-3'>
                            <input type='text' 
                            className='form-control' 
                            placeholder='Phone' 
                            name='phone' 
                            value={phone} 
                            onChange={changeHandler} />
                        </div>
                        <div className='mb-3'>
                            <input type='text' 
                            className='form-control' 
                            placeholder='Subject' 
                            name='subject' 
                            value={subject} 
                            onChange={changeHandler} />
                        </div>
                        <div className='mb-3'>
                            <textarea type='text' 
                            className='form-control' 
                            placeholder='Message' 
                            name='message' 
                            value={message} 
                            onChange={changeHandler} >
                            </textarea>
                        </div>
                        <div className='mb-3 d-flex justify-content-end'>
                            <button type='button' className='btn btn-primary' onClick={addData}>
                                Submit
                            </button>
                        </div>
                    </form>

                    </div>
                    

                </div>

            </div>

        </div>

    </section>
    <Footer />
    </>
  )
}

export default ReachUs