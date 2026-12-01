import React from 'react'
import useFetchData from '../MainPages/FetchData'

const ReachUsList = () => {
    const data=useFetchData("https://hospital-management-backend-agm3.onrender.com/reachus")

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
                                <th>Subject</th>
                                <th>Message</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map(item=>{
                                return(
                                    <tr key={item.id}>
                                        <td>{item.name}</td>
                                        <td>{item.email}</td>
                                        <td>{item.phone}</td>
                                        <td>{item.subject}</td>
                                        <td>{item.message}</td>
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

export default ReachUsList