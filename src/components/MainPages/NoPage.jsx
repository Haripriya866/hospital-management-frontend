import React from 'react'
import mainStyles from './mainStyles.module.css'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

const NoPage = () => {
  return (
    <>
  <Header />
    <h1 className={mainStyles.nopage}>Page - 400 Page Not Found</h1>
    <Footer />
    </>
  )
}

export default NoPage