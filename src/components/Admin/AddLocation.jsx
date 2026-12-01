import React, { useState } from 'react'
import adminStyles from './admin.module.css'
import useFetchData from '../MainPages/FetchData'
import axios from 'axios'

const AddLocation = () => {
    const [data,setData]=useState({
        selectedTreatment:'',
        selectedSubtreatment:'',
        location:''
    })

    const treatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")
    const substreatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/subtreatments")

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
    const filteredSubtreatments=substreatments.filter(item=>item.selectedTreatment===selectedTreatment)

    const submitHandler=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/locations",data)
            alert("Location added succ..")
            setData({
                selectedTreatment:'',
                selectedSubtreatment:'',
                location:''

            })

        }
        catch(error){
            console.error("Error adding location: ",error)
        }
    }
  return (
    <>
    <section className={`my-3 ${adminStyles.admin}`}>
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-12 col-md-10 col-lg-8 mx-auto'>
                    <form onSubmit={submitHandler} className="mb-4">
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
                            <input type='submit' value='Add Location' className="btn btn-primary" />
                        </div>

                    </form>

                </div>

            </div>

        </div>


    </section>
    </>
  )
}

export default AddLocation