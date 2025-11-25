import React, { createContext, useEffect, useState } from 'react'
import { all_products } from '../assets/asset'
import { useNavigate } from 'react-router-dom'
import axios from "axios"

export const MyContext = createContext()

const MyContextProvider = ({children}) => {

  const url = "http://localhost:5000"
  const navigate = useNavigate()

  const [input, setInput] = useState("")
  const [filteredData, setFilteredData] = useState([])
  const [productData, setProductData] = useState([])

  const SearchFun = () => {
    setFilteredData(all_products.filter(a => 
      a.type.toLowerCase().includes(input.toLowerCase())
    ))
  }

  const FetchProductFun = async () => {
    try {
      const product = await axios.get(`${url}/product/products`)
      setProductData(product.data)
    } 
    catch(err) {
      console.log(`Error Name : ${err.name} , Error Message : ${err.message}`)
    }
  }

  useEffect(() => {
    FetchProductFun()
  }, [])

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [loginUsername, setLoginUsername] = useState("")
  const [loginPassword, setLoginPassword] = useState("")

  const RegisterFun = async (e) => {
    try {
      e.preventDefault()
      const formData = { username, password, email }
      await axios.post(`${url}/user/register`, formData)
      alert("Registered Successfully!")
    } 
    catch(err) {
      console.log(`Error Name : ${err.name} , Error Message : ${err.message}`)
    }
  }

  const LoginFun = async (e) => {
    try {
      e.preventDefault()
      const formData = {
        username: loginUsername,
        password: loginPassword
      }

      await axios.post(`${url}/user/login`, formData)
      alert("Login Successfully!")
      navigate("/home")

      localStorage.setItem("username", loginUsername)
    } 
    catch(err) {
      alert("Invalid username and password!")
      console.log(`Error Name : ${err.name} , Error Message : ${err.message}`)
    }
  }

  // CART STATE
  const [cart, setCart] = useState([])

  const LogoutFun = () => {
    localStorage.removeItem("username")
    navigate("/")
    alert("Logout Successfully!")
  }

  const ContextValue = {
    navigate,

    input, setInput,
    SearchFun,
    filteredData,

    productData,

    username, setUsername,
    password, setPassword,
    email, setEmail,

    RegisterFun,

    loginUsername, setLoginUsername,
    loginPassword, setLoginPassword,

    LoginFun,

    LogoutFun,

    cart, setCart
  }

  return (
    <MyContext.Provider value={ContextValue}>
      {children}
    </MyContext.Provider>
  )
}

export default MyContextProvider
