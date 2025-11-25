import React , { useState , useEffect , createContext } from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

export const MyContext = createContext()
const ContextProvider = ({ children }) => {

    const navigate = useNavigate()

    var url = "http://localhost:5000"



    var [ category , setCategory ] = useState("")
    var [ type , setType ] = useState("")
    var [ desc , setDesc ] = useState("")
    var [ price , setPrice ] = useState("")
    var [ img , setImg ] = useState("")

    var [ productData , setProductData ] = useState([])

    var [ updateCategory , setUpdateCategory ] = useState("")
    var [ updateType , setUpdateType ] = useState("")
    var [ updateDesc , setUpdateDesc ] = useState("")
    var [ updatePrice , setUpdatePrice ] = useState("")
    var [ updateImg , setUpdateImg ] = useState("")
    var [ updateID , setUpdateID ] = useState("")

    var [ userData , setUserData ] = useState([])



    const ProductImageFun = (e) => {
        var file = e.target.files[0]
        if(file){
            var reader = new FileReader()
            reader.onloadend = () => {
                setImg(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    

    const ProductSubmitFun = async (e) => {
        try{

            e.preventDefault()

            var formData = {
                img , category , type , desc , price
            }

            await axios.post(`${url}/product/add` ,  formData)
            alert("Product Added!")

        }
        catch(err){
            console.log(`Error Name : ${err.name} , Error message : ${err.message}`)
        }
    }



    const FetchProductData = async () => {
        try{
            const response = await axios.get(`${url}/product/products`)
            setProductData(response.data)
        }
        catch(err){
            console.log(`Error Name : ${err.name} , Error message : ${err.message}`)
        }
    }

    useEffect(() => {
        FetchProductData()
    } , [])



    const RemoveProductFun = async (id) => {
        try{
            if(confirm("Are you sure want to remove this product?")){
                await axios.delete(`${url}/product/remove/${id}`)
                alert("Product Removed!")
                FetchProductData()
            }
        }
        catch(err){
            console.log(`Error Name : ${err.name} , Error message : ${err.message}`)
        }
    }

    

    const UpdateProductFun = (id) => {
        var product = productData.find(a => a._id === id)
        if(product){
            setUpdateCategory(product.category)
            setUpdateType(product.type)
            setUpdateDesc(product.desc)
            setUpdatePrice(product.price)
            setUpdateImg(product.img)
            setUpdateID(product._id)
        }
    }



    const UpdateImageFun = (e) => {
        var file = e.target.files[0]
        if(file){
            var reader = new FileReader()
            reader.onloadend = () => {
                setUpdateImg(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }



    const UpdateSubmitFun = async (e) => {
        try{

            e.preventDefault()

            var formData = {
                category : updateCategory , 
                type : updateType , 
                desc : updateDesc , 
                price : updatePrice , 
                img : updateImg
            }

            await axios.put(`${url}/product/update/${updateID}` , formData)
            alert("Product Updated!")
            FetchProductData()

        }
        catch(err){
            console.log(`Error Name : ${err.name} , Error message : ${err.message}`)
        }
    }



    const FetchUserData = async () => {
        try{
            const user = await axios.get(`${url}/user/users`)
            setUserData(user.data)
        }
        catch(err){
            console.log(`Error Name : ${err.name} , Error message : ${err.message}`)
        }
    }

    useEffect(() => {
        FetchUserData()
    } , [])



    const RemoveUserFun = async (id) => {
        try{
            if(confirm("Are you sure want to remove this user?")){
                await axios.delete(`${url}/user/remove/${id}`)
                alert("User Removed!")
                FetchUserData()
            }
        }
        catch(err){
            console.log(`Error Name : ${err.name} , Error message : ${err.message}`)
        }
    }




    var contextValue = {

        navigate , 

        category , setCategory , 
        type , setType , 
        desc , setDesc , 
        price , setPrice , 
        img , ProductImageFun , 

        ProductSubmitFun , 

        productData , 

        RemoveProductFun , 

        UpdateProductFun , 

        updateCategory , setUpdateCategory , 
        updateType , setUpdateType , 
        updateDesc , setUpdateDesc , 
        updatePrice , setUpdatePrice , 
        updateImg , UpdateImageFun , 

        UpdateSubmitFun , 

        userData , 

        RemoveUserFun
        
    }

  return (
    <MyContext.Provider value={contextValue}>
        { children }
    </MyContext.Provider>
  )
}

export default ContextProvider