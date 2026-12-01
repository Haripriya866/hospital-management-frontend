import axios from 'axios';
import React,{useState,useEffect} from 'react'
import { useNavigate,useParams } from 'react-router-dom';
import adminStyles from "./admin.module.css"

const EditTreatment = () => {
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
    const {id}=useParams();
    const getData=async()=>{
        try{
            const result=await axios.get(`https://hospital-management-backend-agm3.onrender.com/treatments/${id}`)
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
    
    const updateTreatment=async(e)=>{
        try{
            e.preventDefault()
            const result=await axios.put(`https://hospital-management-backend-agm3.onrender.com/treatments/${id}`,data)
            alert("treatment updated succ..")
            navigate("/admindashboard/deletetreatment")
        }
        catch(error){
            console.error("Error updating treatment")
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
                            <input type='text' name='treatment' placeholder='Treatment' className='form-control' value={treatment} onChange={changeHandler} />
                        </div>
                        <div className='mb-3 mb-md-4'>
                            <textarea rows="4" name='description' placeholder='Description' className='form-control' value={description} onChange={changeHandler} ></textarea>
                        </div>
                        <div className='d-grid d-sm-flex justify-content-sm-end'>
                            <button type="button" className='btn btn-primary' onClick={updateTreatment}>
                                Update Treatment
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

export default EditTreatment