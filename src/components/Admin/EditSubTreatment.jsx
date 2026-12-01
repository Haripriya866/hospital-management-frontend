import React, { useEffect, useState } from 'react'
import adminStyles from './admin.module.css'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import useFetchData from '../MainPages/FetchData'

const EditSubTreatment = () => {
    const [data,setData]=useState({
            selectedTreatment: '',
            subtreatment:'',
            description:''
        })
    const {selectedTreatment,subtreatment,description}=data
    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData({
            ...data,
            [name]:value
        })
    }
    const treatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")

    const {id}=useParams();
    const getData=async()=>{
        try{
            const result=await axios.get(`https://hospital-management-backend-agm3.onrender.com/subtreatments/${id}`)
            setData(result.data)
        }
        catch(error){
            console.error("Error fetching data")
        }
    }
 
    useEffect(()=>{
        getData()
    },[id])

    const navigate=useNavigate()
    const updateSubTreatment=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.put(`https://hospital-management-backend-agm3.onrender.com/subtreatments/${id}`,data)
            alert("subtreatment updated succ..")
            navigate("/admindashboard/deletesubtreatment")
        }
        catch(error){
            console.error("Error updating subtreatment")
        }
    }


  return (
    <>
    <section className={`my-3 ${adminStyles.admin}`}>
                <div className='container-fluid'>
                    <div className='row'>
                        <div className='col-12 col-md-10 col-lg-8 mx-auto'>
                            <form className='mb-4'>
                                <div className='mb-3 mb-md-4'>
                                    <select className="form-select" name="selectedTreatment" value={selectedTreatment} onChange={changeHandler}>
                                        <option value=''>Select Treatment</option>
                                        {treatments.map((item)=>{
                                            return(
                                                <option key={item.id} value={item.treatment}>
                                                    {item.treatment}
                                                </option>
                                            )
                                        })}
                                    </select>
    
                                </div>
                                <div className='mb-3 mb-md-4'>
                                    <input type='text' name='subtreatment' placeholder='Sub Treatment' className='form-control' value={subtreatment} onChange={changeHandler} />
                                </div>
                                <div className='mb-3 mb-md-4'>
                                    <textarea rows="4" name='description' placeholder='Sub Treatment Description' className='form-control' value={description} onChange={changeHandler} ></textarea>
                                </div>
                                <div className='d-grid d-sm-flex justify-content-sm-end'>
                                    <button type='button' className='btn btn-primary' onClick={updateSubTreatment}>
                                        Update Sub Treatment
                                    </button>
                                </div>
                            </form>
        
                        </div>
        
                    </div>
        
                </div>
        </section>
    </>
  )
}

export default EditSubTreatment