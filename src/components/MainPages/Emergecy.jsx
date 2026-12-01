import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import mainStyles from "./mainStyles.module.css"

const Emergecy = () => {
    const [data,setData]=useState({
            name:'',
            email:'',
            phone:'',
            service:''
        })

    const {name,email,phone,service}=data

    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData({
            ...data,
            [name]:value
        })
    }

     const submitHandler=async(e)=>{
        try{
            e.preventDefault();
            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/emergency",data)
            alert("emergeny data added succ..")
            setData({
                name:'',
                email:'',
                phone:'',
                service:''
            })
        }
        catch(error){
            console.error("Error adding emergency form data.")
        }
    }

  return (
    <section className={`${mainStyles.emergency} py-3 py-md-4 mb-4 my-3`}>
        <div className='container'>
            <div className='row g-2 g-md-3 align-items-center'>
                <div className='col-12 col-sm-6 col-lg'>
                    <input type='text' className='form-control' placeholder='Name' name='name' value={name} onChange={changeHandler} />
                </div>
                <div className='col-12 col-sm-6 col-lg'>
                    <input type='text' className='form-control' placeholder='Email' name='email' value={email} onChange={changeHandler} />
                </div>
                <div className='col-12 col-sm-6 col-lg'>
                    <input type='text' className='form-control' placeholder='Phone' name='phone' value={phone} onChange={changeHandler} />
                </div>
                <div className='col-12 col-sm-6 col-lg'>  
                    <select className='form-select' onChange={changeHandler} name="service" value={service}  >
                        <option value="">Select Service</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Regular">Regular</option>
                    </select>
                </div>
                <div className='col-12 col-lg'>
                    {service==="Emergency"?
                    (
                        <Link 
                        to="tel:+917676767676" 
                        className='btn btn-danger w-100 w-lg-auto'>
                        Call Now
                        </Link>
                    ):
                    (
                        <button type="button" 
                        className='btn btn-danger w-100 w-lg-auto' 
                        onClick={submitHandler}>
                        Emergency
                        </button>
                    )
                  }         
                </div>     
            </div>
        </div>
    </section>
  )
}

export default Emergecy