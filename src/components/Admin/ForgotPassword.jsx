import React,{useState} from 'react'
import adminStyles from './admin.module.css'
import axios from 'axios';


const ForgotPassword = () => {

    const [data,setData]=useState({
        email:''
    })
    const [error,setError]=useState("")
    const {email}=data;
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
            const result=await axios.get(`https://hospital-management-backend-agm3.onrender.com/users/?email=${email}`)
            if(result.data.length>0){
                setError(result.data[0].password)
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
                    <h1 className="mb-0">Forgot Password</h1>
                </div>
            </div>
        </div>
    </section>

    <section className={`my-4 ${adminStyles.admin}`}>
        <div className='container'>
            <div className='row'>
                <div className='col-12 col-md-10 col-lg-8 mx-auto'>
                    <form onSubmit={submitHandler} >
                        <div className='mb-3 mb-md-4'>
                            <input type='text' 
                            name="email" 
                            placeholder='Username' 
                            className='form-control'
                            value={email} 
                            onChange={changeHandler} />
                        </div>
                        <div className='d-grid d-sm-flex justify-content-sm-end'>
                            <input type='submit' value='Forgot Password' className="btn btn-primary" />
                        </div>
                        <p className='text-center text-success my-4 text-break'>{error && `Your password is ${error}`}</p>
                    
                    </form>
                    
                    
                </div>
            </div>
        </div>
    </section>

    </>
  )
}

export default ForgotPassword