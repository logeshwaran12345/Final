import React from 'react'
import { useNavigate } from 'react-router-dom'

const MainContent = () => {

    const navigate=useNavigate()

    return (
        <>
        <br />
        <br />
       <div className='m-3'>
            <h1 className='text-center contact'>Contact Us</h1>
            <p className='text-center my-3 cursur'><span className='text-dark'  onClick={()=>navigate("/")}>Home</span><span className='text-secondary'>/Contact Us</span></p>
       </div>
        </>
    )
}

export default MainContent