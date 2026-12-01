import React,{useState,useEffect} from 'react'
import axios from 'axios'
import { NavLink } from 'react-router-dom'
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import DataTable from 'datatables.net-dt'

const DeleteSubTreatment = () => {
    const [data,setData]=useState([])
    const getData=async()=>{
        try{
            const result=await axios.get("https://hospital-management-backend-agm3.onrender.com/subtreatments");
            setData(result.data)
        }
        catch(error){
            console.error("Error fetching sub treatments: ",error)
        }
    }
    useEffect(()=>{
        getData() 
        setTimeout(()=>{
            new DataTable('#myTables');
        },1000)
    },[])

    const deleteSubTreatment=async(id)=>{
        try{
            const result=await axios.delete(`https://hospital-management-backend-agm3.onrender.com/subtreatments/${id}`) 
            alert("subtreatment deleted")
            getData()
        }
        catch(error){
            console.error("Error deleting subtreatment")
        }
    }
  return (
    <>
    <section className='my-3'>
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-12'>
                    <div className="table-responsive">
                        <table className='table table-bordered table-striped align-middle' id="myTables">
                            <thead >
                                <tr>
                                    <th>Treatment</th>
                                    <th>Sub Treatment</th>
                                    <th>Description</th>
                                    <th>Action</th>
                                </tr>

                            </thead>
                            <tbody>
                                {data.map(item=>{
                                    return(
                                        <tr key={item.id}>
                                            <td>{item.selectedTreatment}</td>
                                            <td>{item.subtreatment}</td>
                                            <td>{item.description}</td>
                                            <td className='text-nowrap'>
                                                <div className="d-flex gap-2"> 
                                                    <button className='btn btn-danger' onClick={()=>deleteSubTreatment(item.id)}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                    <NavLink to={`/admindashboard/editsubtreatment/${item.id}`} className="btn btn-primary">
                                                            <i className="fa-solid fa-pen-to-square"></i>
                                                    </NavLink>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}

                            </tbody>
                        </table>
                    </div>


                </div>

            </div>

        </div>
    </section>
    </>
  )
}

export default DeleteSubTreatment