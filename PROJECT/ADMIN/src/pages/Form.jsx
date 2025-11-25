import React from 'react'
import { my_asset } from '../assets/asset'
import { useContext } from 'react'
import { MyContext } from '../context/ContextProvider'

const Form = () => {

    const { category , setCategory , type , setType , desc , setDesc , price , setPrice , img , ProductImageFun , ProductSubmitFun , navigate } = useContext(MyContext)

  return (
    <>
        <div className="container">

            <div className="d-flex justify-content-between my-4">
                <h4>Add Products</h4>
                <div>
                    <button className='btn btn-primary me-3 ' onClick={() => navigate("/product")}>View Products</button>
                    <button className='btn btn-primary' onClick={() => navigate("/user")}>View Users</button>
                </div>
            </div>

            <form onSubmit={ProductSubmitFun}>

                <input type="file" id='productImage' hidden onChange={ProductImageFun} />

                <label htmlFor="productImage">
                    <img src={img ? img : my_asset.upload_img} alt="" height={200} width={200} />
                </label>

                <select className='form-control my-3' value={category} onChange={e => setCategory(e.target.value)}>
                    <option hidden>choose</option>
                    <option>New Arrivals</option>
                    <option>Shop</option>
                </select>

                <input type="text" className='form-control my-3' placeholder='Enter product type...' value={type} onChange={e => setType(e.target.value)} />
                <input type="text" className='form-control my-3' placeholder='Enter product desc...' value={desc} onChange={e => setDesc(e.target.value)} />
                <input type="number" className='form-control my-3' placeholder='Enter product price...' value={price} onChange={e => setPrice(e.target.value)} />
                <input type="submit" className='btn btn-primary w-100' />

            </form>

        </div>
    </>
  )
}

export default Form