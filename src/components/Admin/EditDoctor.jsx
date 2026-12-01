import React, { useEffect, useState } from 'react'
import useFetchData from '../MainPages/FetchData';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import adminStyles from "./admin.module.css"

const EditDoctor = () => {
    const [data,setData]=useState({
        selectedTreatment:'',
        selectedSubtreatment:'',
        selectedLocation:'',
        name:'',
        qualification:'',
        yoe:'',
        phone:'',
        email:'',
        hospitalName:'',
        description:''        
    })
    const {selectedTreatment,selectedSubtreatment,selectedLocation,name,qualification,yoe,phone,email,hospitalName,description}=data;
    const changeHandler=(e)=>{
        const {name,value}=e.target;
        setData(prev=>{
            const updated={
                ...prev,
                [name]:value
            }
            if(name==="selectedTreatment"){
                updated.selectedSubtreatment=""
                updated.selectedLocation=""
            }
            if(name==="selectedSubtreatment"){
                updated.selectedLocation=""
            }
            return updated
        })
    }
    const treatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")
    const subtreatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/subtreatments")
    const locations=useFetchData("https://hospital-management-backend-agm3.onrender.com/locations")

    const filteredSubtreatments=subtreatments.filter(item=>item.selectedTreatment===selectedTreatment)

    const filteredLocations=locations.filter(item=>item.selectedSubtreatment===selectedSubtreatment)

    const {id}=useParams()
    const getData=async()=>{
        try{
            const result=await axios.get(`https://hospital-management-backend-agm3.onrender.com/doctors/${id}`)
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

    const updateDoctor=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.put(`https://hospital-management-backend-agm3.onrender.com/doctors/${id}`,data);
            alert("Doctor updated succ..")
            navigate("/admindashboard/deletedoctor")
        }
        catch(error){
            console.error("Error updating doctor: ",error)
        }
    }
  return (
    <>
    <section className={`my-3 ${adminStyles.admin}`}>
            <div className='container-fluid'>
                <div className='row'>
                    <div className='col-12 col-lg-10 col-xl-8 mx-auto'>
                        <form className='mb-4'>
                            <div className='row g-3 g-md-4'>
                                <div className='col-12 col-md-6 mb-3'>
                                    <select className='form-select' onChange={changeHandler} name="selectedTreatment" value={selectedTreatment}>
                                        <option value=''>Select Treatment</option>
                                        {treatments.map(item=>{
                                            return(
                                                <option key={item.id} value={item.treatment}>
                                                    {item.treatment}
                                                </option>
                                            )
                                        })}
                                    </select>
                                </div>
                                <div className='col-12 col-md-6 mb-3'>
                                    <select className='form-select' onChange={changeHandler} name="selectedSubtreatment" value={selectedSubtreatment}>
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
    
                            </div>
                            <div className='row'>
                                <div className='col-12 col-md-6 mb-3'>
                                    <select className='form-select' onChange={changeHandler} name="selectedLocation" value={selectedLocation}>
                                        <option value=''>Select Location</option>
                                        {filteredLocations.map(item=>{
                                            return(
                                                <option key={item.id} value={item.location}>
                                                    {item.location}
                                                </option>
                                            )
                                        })}
                                    </select>
                                </div>
                                <div className='col-12 col-md-6 mb-3'>
                                    <input type='text' name='name' placeholder='Doctor Name' className='form-control' value={name} onChange={changeHandler} />
                                </div>
    
                            </div>
                            <div className='row'>
                                <div className='col-12 col-md-6 mb-3'>
                                    <input name="qualification" type='text' className='form-control' placeholder='Qualification' onChange={changeHandler} value={qualification} />
    
                                </div>
                                <div className='col-12 col-md-6 mb-3'>
                                    <input name="yoe" type='text' className='form-control' placeholder='Year Of Experience' onChange={changeHandler} value={yoe} />
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-12 col-md-6 mb-3'>
                                    <input name="phone" type='tel' className='form-control' placeholder='Phone' onChange={changeHandler} value={phone} />
    
                                </div>
                                <div className='col-12 col-md-6 mb-3'>
                                    <input name="email" type='email' className='form-control' placeholder='Email' onChange={changeHandler} value={email} />
    
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-12 mb-3'>
                                    <input name="hospitalName" type='text' className='form-control' placeholder='Hospital Name' onChange={changeHandler} value={hospitalName} />
                                </div>
                            </div>
                            <div className='row'>
                                <div className='mb-3 col-12'>
                                    <textarea name="description" rows="4" className='form-control' placeholder='Description' onChange={changeHandler} value={description}>
                                    </textarea>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-12 d-grid d-sm-flex justify-content-sm-end'>
                                    <button type='button' className='btn btn-primary' onClick={updateDoctor}>
                                        Update Doctor
                                    </button>
                                </div>
                            </div>
    
                        </form>
    
                    </div>
    
                </div>
    
            </div>
    
        </section>
    </>
  )
}

export default EditDoctor