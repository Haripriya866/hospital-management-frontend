import React from 'react'
import useFetchData from '../MainPages/FetchData'

const EmergencyList = () => {
    const data=useFetchData("https://hospital-management-backend-agm3.onrender.com/emergency")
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
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Service</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map(item=>{
                                return(
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.phone}</td>
                                        <td>{item.service}</td>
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

export default EmergencyList