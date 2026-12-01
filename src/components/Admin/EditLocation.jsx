import React, { useState,useEffect } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import useFetchData from '../MainPages/FetchData'
import adminStyles from "./admin.module.css"
import axios from 'axios'

const EditLocation = () => {
    const [data,setData]=useState({
            selectedTreatment:'',
            selectedSubtreatment:'',
            location:''
        })


    const {selectedTreatment,selectedSubtreatment,location}=data;

    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData(prev=>{
            const updated={
                ...prev,
                [name]:value
            }
            if(name==="selectedTreatment"){
                updated.selectedSubtreatment=""
            }
            return updated
        })
    }

    const treatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")
    const substreatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/subtreatments")

    const filteredSubtreatments=substreatments.filter(item=>item.selectedTreatment===selectedTreatment)

    const {id}=useParams()
    const getData=async()=>{
        try{
            const result=await axios.get(`https://hospital-management-backend-agm3.onrender.com/locations/${id}`)
            setData(result.data)
        }
        catch(error){
            console.error("Error fetching data: ",error)
        }

    }
    useEffect(()=>{
        getData()
    },[id])
    
    const navigate=useNavigate()

    const updateLocation=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.put(`https://hospital-management-backend-agm3.onrender.com/locations/${id}`,data)
            alert("location updated succ..") 
            navigate("/admindashboard/deletelocation")
        }
        catch(error){
            console.error("Error updating location: ",error)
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
                                <select className='form-select' name='selectedTreatment' value={selectedTreatment} onChange={changeHandler}>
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
                                <select className='form-select' name='selectedSubtreatment' value={selectedSubtreatment} onChange={changeHandler}>
                                    <option value=''>Select Sub Treatment</option>
                                    {filteredSubtreatments.map(item=>{
                                        return(
                                            <option key={item.id} value={item.subtreatment}>
                                                {item.subtreatment}
                                            </option>
                                        )
                                    })}
    
                                </select>
                            </div>
                            <div className='mb-3 mb-md-4'>
                                <input type='text' className='form-control' placeholder='Location' name='location'  value={location} onChange={changeHandler} />
    
                            </div>
                            <div className='d-grid d-sm-flex justify-content-sm-end'>
                                <button  type='button' className='btn btn-primary' onClick={updateLocation}>
                                    Update Location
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

export default EditLocation