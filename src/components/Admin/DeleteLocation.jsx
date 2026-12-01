import React, { useEffect, useState } from 'react'
import useFetchData from '../MainPages/FetchData'
import { NavLink } from 'react-router-dom'
import axios from 'axios'
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import DataTable from 'datatables.net-dt'

const DeleteLocation = () => {
    const [data,setData]=useState([])
    const getData=async()=>{
        try{
            const result=await axios.get("https://hospital-management-backend-agm3.onrender.com/locations");
            setData(result.data)
        }
        catch(error){
            console.error("Error fetching locations: ",error)
        }
    }
    useEffect(()=>{
        getData() 
        setTimeout(()=>{
            new DataTable('#myTables');
        },1000)
    },[])

    
    const deleteLocation=async(id)=>{
        try{
            const result=await axios.delete(`https://hospital-management-backend-agm3.onrender.com/locations/${id}`) 
            alert("location deleted")
            getData()
        }
        catch(error){
            console.error("Error deleting location")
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
                            <thead>
                                <tr>
                                    <th>Treatment</th>
                                    <th>Subtreatment</th>
                                    <th>Location</th>
                                    <th>Action</th>
                                </tr>

                            </thead>
                            <tbody>
                                {data.map(item=>{
                                    return(
                                        <tr key={item.id}>
                                            <td>{item.selectedTreatment}</td>
                                            <td>{item.selectedSubtreatment}</td>
                                            <td>{item.location}</td>
                                            <td className="text-nowrap">
                                                <div className="d-flex gap-2">
                                                    <button className='btn btn-danger' onClick={()=>deleteLocation(item.id)}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                    <NavLink to={`/admindashboard/editlocation/${item.id}`} className='btn btn-primary'>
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

export default DeleteLocation