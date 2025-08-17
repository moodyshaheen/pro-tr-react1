import React, { useContext } from 'react'
import { FaCheck } from "react-icons/fa";
import { FaTruck } from "react-icons/fa";
import { displayContexet } from '../../contexet/DisplayContexet';


function Services() {

  const {test} = useContext(displayContexet)
  return (
    <div className='Services'>
        <div className="container">
          <div className="row">
    <div className="col-lg-3 col-md-6">
      <div className='bg-white py-3 border px-4'>
        <FaCheck style={{color: 'var(--main-color)'}} className='fs-5'/> <span className='ms-2'>Quality Product</span>
      </div>
          </div>
           <div className="col-lg-3 col-md-6">
      <div className='bg-white py-3 border px-4'>
        <FaTruck style={{color: 'var(--main-color)'}} className='fs-5'/> <span className='ms-2'>Quality Product</span>
      </div>
          </div>
           <div className="col-lg-3 col-md-6">
      <div className='bg-white py-3 border px-4'>
        <FaCheck style={{color: 'var(--main-color)'}} className='fs-5'/> <span className='ms-2'>Quality Product</span>
      </div>
          </div>
           <div className="col-lg-3 col-md-6">
      <div className='bg-white py-3 border px-4'>
        <FaTruck style={{color: 'var(--main-color)'}} className='fs-5'/> <span className='ms-2'>Quality Product</span>
      </div>
          </div>
          </div>
      
        </div>
    </div>
  )
}

export default Services