import React from 'react'
import useFetchData from '../MainPages/FetchData'

const AppointmentsList = () => {
    const data=useFetchData("https://hospital-management-backend-agm3.onrender.com/appointments")
  return (
    <>
    <section className='my-3'>
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-12'>
                    <div className='table-responsive'>
                    <table className='table table-bordered table-striped align-middle'>
                        <thead>
                            <tr>
                                <th>Treatment</th>
                                <th>Sub Treatment</th>
                                <th>Location</th>
                                <th>Doctor</th>
                                <th>Patient Name</th>
                                <th>Patient Phone</th>
                                <th>Patient Email</th>
                                <th>Date</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map(item=>{
                                return(
                                    <tr key={item.id}>
                                        <td>{item.tname}</td>
                                        <td>{item.subtname}</td>
                                        <td>{item.location}</td>
                                        <td>{item.doctorName}</td>
                                        <td>{item.patientName}</td>
                                        <td>{item.patientPhone}</td>
                                        <td>{item.patientEmail}</td>
                                        <td>{item.date}</td>
                                        <td>{item.time}</td>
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

export default AppointmentsList