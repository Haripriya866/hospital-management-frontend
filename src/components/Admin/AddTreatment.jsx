import axios from 'axios';
import React,{useState} from 'react'
import adminStyles from "./admin.module.css"

const AddTreatment = () => {
    const [data,setData]=useState({
        treatment:'',
        description:''
    })
    const {treatment,description}=data;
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
            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/treatments",data)
            alert("Treatment added succ..")
            setData({
                treatment:'',
                description:''
            })

        }
        catch(error){
            console.error("Error adding treatment: ",error)
        }
    }
    
  return (
    <>
    <section className={`my-3 ${adminStyles.admin}`}>
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-12 col-md-10 col-lg-8 mx-auto'>
                    <form onSubmit={submitHandler} className='mb-4'>
                        <div className='mb-3 mb-md-4'>
                            <input type='text' name='treatment' placeholder='Treatment' className='form-control' value={treatment} onChange={changeHandler} />
                        </div>
                        <div className='mb-3 mb-md-4'>
                            <textarea rows="4" name='description' placeholder='Description' className='form-control' value={description} onChange={changeHandler} ></textarea>
                        </div>
                        <div className='d-grid d-sm-flex justify-content-sm-end'>
                            <input type='submit' value='Add Treatment' className="btn btn-primary" />
                        </div>
                    </form>

                </div>

            </div>

        </div>
    </section>
    </>
  )
}

export default AddTreatment