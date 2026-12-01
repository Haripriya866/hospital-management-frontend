import axios from 'axios'
import React,{useState} from 'react'
import useFetchData from '../MainPages/FetchData'
import adminStyles from './admin.module.css'

const AddSubTreatment = () => {
 
    const [data,setData]=useState({
        selectedTreatment: '',
        subtreatment:'',
        description:''
    })
    const {selectedTreatment,subtreatment,description}=data

    const treatments=useFetchData("https://hospital-management-backend-agm3.onrender.com/treatments")

    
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
            const result=await axios.post("https://hospital-management-backend-agm3.onrender.com/subtreatments",data)
            alert("sub treatment added succ..")
            setData({
                selectedTreatment: '',
                subtreatment:'',
                description:''
            })

        }
        catch(error){
            console.error("Error adding sub treatment: ",error)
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
                                <input type='submit' value='Add Sub Treatment' className="btn btn-primary" />
                            </div>
                        </form>
    
                    </div>
    
                </div>
    
            </div>
    </section>
    </>
  )
}

export default AddSubTreatment