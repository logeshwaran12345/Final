import React, { useContext } from 'react'
import { MyContext } from '../context/ContextProvider'

const Users = () => {

    const { navigate , userData , RemoveUserFun } = useContext(MyContext)

  return (
    <>
        <div className="container">

            <div className="d-flex justify-content-between my-4">
                <h4>User List</h4>
                <button className='btn btn-primary' onClick={() => navigate("/")}>Add Products</button>
            </div>

            <table className='table table-primary align-middle text-center'>
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>Password</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        userData.length === 0 
                        ? 
                            <tr>
                                <td colSpan={4} className='text-danger'>No User Found!</td>
                            </tr>
                        : 
                            userData.map((value , index) => {
                                return(
                                    <tr key={index}>
                                        <td>{value.username}</td>
                                        <td>{value.password}</td>
                                        <td>{value.email}</td>
                                        <td><button className='btn btn-danger' onClick={() => RemoveUserFun(value._id)}>Remove</button></td>
                                    </tr>
                                )
                            })
                    }
                </tbody>
            </table>

        </div>
    </>
  )
}

export default Users