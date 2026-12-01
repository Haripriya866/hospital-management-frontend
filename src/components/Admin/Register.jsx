import React,{useState} from 'react'
import adminStyles from './admin.module.css'
import axios from 'axios';
import {useNavigate} from 'react-router-dom'

const Register = () => {
    const [data,setData]=useState({
        name:'',
        email:'',
        password:'',
        cpassword:'',
        address:''
    })
    const {name,email,password,cpassword,address}=data;

    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData({
            ...data,
            [name]:value
        })
    }
    const [errors,setErrors]=useState({})

    const navigate=useNavigate()

    const submitHandler=async(e)=>{
        try{
            e.preventDefault()
            let newErrors={}
            let nameExp=/^[a-zA-Z\s]+$/
            let emailExp=/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/
            let addressExp=/^[a-zA-Z0-9\s,'-]+$/
            let passwordExp=/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/
            if(name===""){
                newErrors.name="please enter name"
            }
            else{
                if(name.match(nameExp)){
                    newErrors.name=""
                }
                else{
                    newErrors.name="please enter alphabets"
                }
            }

            if(email===""){
                newErrors.email="please enter email"
            }
            else{
                if(email.match(emailExp)){
                    newErrors.email=""
                }
                else{
                    newErrors.email="please enter valid email"
                }
            }

            if(password===""){
                newErrors.password="please enter password"
            }
            else{
                if(password===name){
                    newErrors.password="name and password should not be same"
                }
                else{
                    if(password.length<4){
                        newErrors.password="weak password"
                    }
                    else{
                        if(password.match(passwordExp)){
                            newErrors.password=""
                        }
                        else{
                            newErrors.password="Use 1 uppercase, 1 lowercase, 1 digit, 1 special character"
                        }
                    }
                }
            }
            if(cpassword===""){
                newErrors.cpassword="Please confirm your password"
            }
            else{
                if(password===cpassword){
                newErrors.cpassword=""
                }
                else{
                    newErrors.cpassword="password and confirm password should be same"
                }
            }
            

            if(address===""){
            newErrors.address="please enter address"
            }
            else{
                if(address.match(addressExp)){
                    newErrors.address=''
                }
                else{
                    newErrors.address="please enter valid address"
                }
            }
            

            setErrors(newErrors)

            const hasErrors = Object.values(newErrors).some(
            (error) => error !== ""
            )

            if (hasErrors) {
            return
            }

            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/users",data)
            alert("Admin Registered succ..")
            navigate("/admin")
        }
        catch(error){
            console.error("Error Registering Admin: ",error)
        }
    }
  return (
    <>
    <section className={`${adminStyles.bread} py-2 py-md-3`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12'>
                    <h1 className='mb-0'>Admin Register</h1>
                </div>
            </div>
        </div>
    </section>

    <section className={`my-4 ${adminStyles.admin}`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12 col-md-10 col-lg-8 mx-auto'>
                    <form onSubmit={submitHandler}>
                        <div className='mb-3 mb-md-4'>
                            <input type='text' name="name" placeholder='Name' className='form-control' value={name} onChange={changeHandler} />
                            {
                                errors.name && <p className='text-danger small mt-1 mb-0'>{errors.name}</p>
                            }
                        </div>
                        <div className='mb-3 mb-md-4'>
                            <input type='text' name="email" placeholder='Username' className='form-control' value={email} onChange={changeHandler} />
                            {
                                errors.email && <p className='text-danger small mt-1 mb-0'>{errors.email}</p>
                            }
                        </div>
                        <div className='mb-3 mb-md-4'>
                            <input type='password' name='password' className='form-control' placeholder='Password' value={password} onChange={changeHandler} />
                            {
                                errors.password && <p className='text-danger small mt-1 mb-0'>{errors.password}</p>
                            }
                        </div>
                        <div className='mb-3 mb-md-4'>
                            <input type='password' name='cpassword' className='form-control' placeholder='Confirm Password' value={cpassword} onChange={changeHandler} />
                            {
                                errors.cpassword && <p className='text-danger small mt-1 mb-0'>{errors.cpassword}</p>
                            }
                        </div>
                        <div className='mb-3 mb-md-4'>
                            <input type='text' name="address" placeholder='Address' className='form-control' value={address} onChange={changeHandler} />
                            {
                                errors.address && <p className='text-danger small mt-1 mb-0'>{errors.address}</p>
                            }
                        </div>
                        <div className="d-grid d-sm-flex justify-content-sm-end">
                            <input type='submit' value='Register' className="btn btn-primary" />
                        </div>
                    </form>

                </div>

            </div>

        </div>

    </section>
    </>
  )
}

export default Register