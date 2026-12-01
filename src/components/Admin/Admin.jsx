import React,{useContext, useState} from 'react'
import axios from 'axios'
import {Link,useNavigate} from 'react-router-dom'

import adminStyles from './admin.module.css'
import { Store } from '../../../Routing'


const Admin = () => {
    const {setUsername,setToken}=useContext(Store)
    const [data,setData]=useState({
        email:'',
        password:''
    })
    const {email,password}=data
    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData({
            ...data,
            [name]:value
        })
    }
    const navigate=useNavigate();
    const submitHandler=async(e)=>{
        try{
            e.preventDefault();
            const result=await axios.get(`https://hospital-management-backend-agm3.onrender.com/users/?email=${email}&password=${password}`)
            if(result.data.length>0){
                setUsername(result.data[0].name)
                setToken(result.data[0].id)
                console.log(result.data)
                // console.log(result.data[0].id)
                // setToken(result.data[0].id)
                alert("Login Successful")
                
                navigate('/admindashboard')
            }
            else{
                alert("Invalid Credentials")
            }
        }
        catch(error){
            console.log(error)
        }
    }
  return (
    <>
    <section className={`${adminStyles.bread} py-2 py-md-3`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <h1 className='mb-0'>Admin Login</h1>
                </div>
            </div>
        </div>
    </section>

    <section className={`my-4 ${adminStyles.admin}`}>
        <div className='container'>
            <div className='row align-items-center g-4'>
                        <div className='col-12 col-md-5 text-center'>
                            <img src='images/login-page-img.png' 
                            alt='login-image' 
                            className={`img-fluid ${adminStyles.admin_image}`} />
                        </div>
                        <div className='col-md-7 d-flex justify-content-center align-items-center'>
                            <form onSubmit={submitHandler} className="w-100">
                               <div className='mb-3 mb-md-4'>
                                    <input type='text' 
                                    name="email" 
                                    placeholder='Username' 
                                    className='form-control'
                                    value={email} 
                                    onChange={changeHandler} />
                               </div>
                               <div className='mb-3 mb-md-4'>
                                    <input type='password' name='password' className='form-control' placeholder='Password' value={password} onChange={changeHandler} />
                               </div>
                               <div className='d-grid d-sm-flex justify-content-sm-end'>
                                    <input type='submit' value='Login' className="btn btn-primary" />
                                </div>
                                <div className='mt-3 d-flex flex-column flex-sm-row justify-content-sm-between gap-2'>
                                  
                                        <Link to='/forgotpassword'>
                                        Forgot Password?
                                        </Link>
                                   
                                
                                        <Link to='/register'>
                                        Create a new User
                                        </Link>
                                  
                                </div>
                            </form>


                        </div>
            </div>
        </div>
    </section>

    </>
  )
}

export default Admin