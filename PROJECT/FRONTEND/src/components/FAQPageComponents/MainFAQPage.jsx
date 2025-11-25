import React from 'react'
import { useNavigate } from 'react-router-dom'

const MainFAQPage = () => {

  const navigate=useNavigate()
  
  return (
    <div>
        <br />
        <br />
       <div className='m-3'>
            <h1 className='text-center contact'>FAQs</h1>
            <p className='text-center my-3 cursur'><span className='text-dark'  onClick={()=>navigate("/")}>Home</span><span className='text-secondary'>/FAQs</span></p>
       </div>
    </div>
  )
}

export default MainFAQPage