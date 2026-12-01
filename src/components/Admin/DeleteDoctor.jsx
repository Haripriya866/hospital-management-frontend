import React, { useEffect, useState } from 'react'
import useFetchData from '../MainPages/FetchData'
import { NavLink } from 'react-router-dom'
import axios from 'axios'
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import DataTable from 'datatables.net-dt'

const DeleteDoctor = () => {
    const [data,setData]=useState([])
    const getData=async()=>{
        try{
            const result=await axios.get("https://hospital-management-backend-agm3.onrender.com/doctors");
            setData(result.data)
        }
        catch(error){
            console.error("Error fetching doctor : ",error)
        }
    }
    useEffect(()=>{
        getData() 
        setTimeout(()=>{
            new DataTable('#myTables');
        },1000)
    },[])

    
    const deleteDoctor=async(id)=>{
        try{
            const result=await axios.delete(`https://hospital-management-backend-agm3.onrender.com/doctors/${id}`) 
            alert("doctor deleted")
            getData()
        }
        catch(error){
            console.error("Error deleting doctor")
        }
    }
  return (
    <>
    <section className='my-3'>
        <div className='container-fluid'>
            <div className='row'>
                <div className="col-12">
                    <div className='table-responsive'>
                        <table className='table table-bordered table-striped align-middle' id="myTables">
                            <thead>
                                <tr>
                                    <th>Treatment</th>
                                    <th>Subtreatment</th>
                                    <th>Location</th>
                                    <th>Doctor Name</th>
                                    <th>Qualification</th>
                                    <th>YOE</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Hospital Name</th>
                                    <th>Description</th>
                                    <th>Action</th>
                                </tr>

                            </thead>
                            <tbody>
                                {data.map(item=>{
                                    return(
                                        <tr key={item.id}>
                                            <td>{item.selectedTreatment}</td>
                                            <td>{item.selectedSubtreatment}</td>
                                            <td>{item.selectedLocation}</td>
                                            <td>{item.name}</td>
                                            <td>{item.qualification}</td>
                                            <td>{item.yoe}</td>
                                            <td>{item.phone}</td>
                                            <td>{item.email}</td>
                                            <td>{item.hospitalName}</td>
                                            <td>{item.description}</td>
                                            <td className="text-nowrap">
                                                <div className="d-flex gap-2">
                                                    <button className='btn btn-danger' onClick={()=>deleteDoctor(item.id)}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                    <NavLink to={`/admindashboard/editdoctor/${item.id}`} className='btn btn-primary'>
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

export default DeleteDoctor