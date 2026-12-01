import React, { useState } from 'react'
import adminStyles from "./admin.module.css"
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const BookAppointment = () => {
    const {trename,subtrename,loc,docName}=useParams()
    const [data,setData]=useState({
        tname:trename ||'',
        subtname:subtrename || '',
        location:loc || '',
        doctorName:docName || '',
        patientName:'',
        patientPhone:'',
        patientEmail:'',
        date:'',
        time:'',
        message:''
    })
    const {tname,subtname,location,doctorName,patientName,patientPhone,patientEmail,date,time,message}=data

    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData({
            ...data,
            [name]:value
        })
    }
    const submitHandler=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/appointments",data)
            alert("Appointment booked succ..")
            setData({
                tname:'',
                subtname:'',
                location:'',
                doctorName:'',
                patientName:'',
                patientPhone:'',
                patientEmail:'',
                date:'',
                time:'',
                message:''
            })
        }
        catch(error){
            console.error("Error booking appointment: ",error)
        }
    }
  return (
    <>
    <Header />
    <section className={`${adminStyles.book_appointment} py-2 py-md-3`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <h1 className='mb-0'>Book Appointment</h1>
                </div>
            </div>
        </div>
    </section>

    <section className='my-4 my-md-5'>
        <div className='container'>
            <div className={`p-3 p-md-4 ${adminStyles.bx_shadow}`}>
                 <div className="row g-3">
                    <div className='col-12 col-md-6'>
                        <input type='text' className='form-control' placeholder='Treatment Name' name='tname' value={tname} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-md-6'>
                        <input type='text' className='form-control' placeholder='Sub Treatment Name' name='subtname' value={subtname} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-md-6'>
                        <input type='text' className='form-control' placeholder='Location' name='location' value={location} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-md-6'>
                        <input type='text' className='form-control' placeholder='Doctor Name' name='doctorName' value={doctorName} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-md-6'>
                        <input type='text' className='form-control' placeholder='Patient Name' name='patientName' value={patientName} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-md-4'>
                        <input type='tel' className='form-control' placeholder='Patient Phone' name='patientPhone' value={patientPhone} onChange={changeHandler}  />
                    </div>

                    <div className='col-12 col-md-4'>
                        <input type='email' className='form-control' placeholder='Patient Email' name='patientEmail' value={patientEmail} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-sm-6 col-md-4'>
                        <input type='date' className='form-control' placeholder='Date' name='date' value={date} onChange={changeHandler}  />
                    </div>
                    <div className='col-12 col-sm-6 col-md-4'>
                        <input type='time' className='form-control' placeholder='Time' name='time' value={time} onChange={changeHandler}  />
                    </div>

                    <div className='col-12'>
                        <textarea rows="4" className='form-control' placeholder='Message' name='message' value={message} onChange={changeHandler}  ></textarea>
                    </div>
                    <div className='col-12 d-grid d-sm-flex justify-content-sm-end'>
                        <button className='btn btn-primary' type='button' onClick={submitHandler}>
                            Book Appointment
                        </button>

                    </div>
                </div>

            </div>
        </div>
    </section>
    <Footer />
    </>
  )
}

export default BookAppointment