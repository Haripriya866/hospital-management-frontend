import React from 'react'
import adminStyles from "./admin.module.css"

const Footer = () => {
  return (
    <>
    <footer className={`${adminStyles.footer}`}>
        <div className='container-fluid'>
            <div className='row'>
                <div className='col-12 text-center'>
                    <p className='mb-0'>&copy; 2026 AegisCura HMS</p>
                </div>
            </div>
        </div>
    </footer>
    </>
  )
}

export default Footer