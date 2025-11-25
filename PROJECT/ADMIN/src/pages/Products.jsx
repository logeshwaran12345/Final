import React, { useContext } from 'react'
import { MyContext } from '../context/ContextProvider'

const Products = () => {

    const { navigate , productData , RemoveProductFun , UpdateProductFun , updateCategory , setUpdateCategory ,  updateType , setUpdateType ,  updateDesc , setUpdateDesc ,  updatePrice , setUpdatePrice , updateImg , UpdateImageFun , UpdateSubmitFun } = useContext(MyContext)

  return (
    <>
        <div className="container">

            <div className="d-flex justify-content-between my-4">
                <h4>Products List</h4>
                <button className='btn btn-primary' onClick={() => navigate("/")}>Add Products</button>
            </div>

            <table className='table table-primary align-middle text-center'>
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Category</th>
                        <th>Type</th>
                        <th>Desc</th>
                        <th>Price</th>
                        <th>Edit</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        productData.length === 0 
                        ? 
                            <tr>
                                <td colSpan={7} className='text-danger'>No Product Found!</td>
                            </tr>
                        : 
                            productData.map((value , index) => {
                                return(
                                    <tr key={index}>
                                        <td><img src={value.img} alt="" height={80} /></td>
                                        <td>{value.category}</td>
                                        <td>{value.type}</td>
                                        <td>{value.desc}</td>
                                        <td>{value.price}</td>
                                        <td><button className='btn btn-warning' data-bs-toggle="modal" data-bs-target="#abc" onClick={() => UpdateProductFun(value._id)}>Update</button></td>
                                        <td><button className='btn btn-danger' onClick={() => RemoveProductFun(value._id)}>Remove</button></td>
                                    </tr>
                                )
                            })
                    }
                </tbody>
            </table>

            <div className="modal fade" id='abc'>
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4>Update Product</h4>
                            <button className='btn-close' data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <form className="container" onSubmit={UpdateSubmitFun}>

                                <input type="file" id='updateImage' hidden onChange={UpdateImageFun} />

                                <label htmlFor="updateImage">
                                    <img src={updateImg} alt="" height={200} width={200} />
                                </label>

                                <select className='form-control my-3' value={updateCategory} onChange={e => setUpdateCategory(e.target.value)} >
                                    <option>New Arrivals</option>
                                    <option>Shop</option>
                                </select>

                                <input type="text" className='form-control my-3' value={updateType} onChange={e => setUpdateType(e.target.value)} />
                                <input type="text" className='form-control my-3' value={updateDesc} onChange={e => setUpdateDesc(e.target.value)} />
                                <input type="number" className='form-control my-3' value={updatePrice} onChange={e => setUpdatePrice(e.target.value)} />

                                <input type="submit" className='btn btn-primary w-100' />

                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </>
  )
}

export default Products