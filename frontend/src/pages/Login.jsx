import React, { useState,useContext} from 'react'
import loginIcons from "../assets/signin.gif"
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';
import SummaryApi from "../common"
import {toast} from "react-toastify"
import { useNavigate } from "react-router-dom"
import Context from "../context"

const Login = () => {

const [showPassword,setShowPassword] = useState(false)
    const [data, setData] = useState({

        email: "",
        password :""
    })
    const navigate = useNavigate() 
    const {fetchUserDetails , fetchUserAddToCart} = useContext(Context)
    

    
    const handleOnChange = (e) => {
    
        const{ name , value} = e.target
        
        setData((preve) => {
            return ({
                ...preve,
                [name]:value
            })
        })
    }
    console.log("data login",data)


    const handleSubmit = async(e) => {
        e.preventDefault()
        
           const dataResponse = await fetch(SummaryApi.signIn.url, {
               method: SummaryApi.signIn.method,
               credentials : "include",
              headers: {
                "content-type" : "application/json"
              },
              body : JSON.stringify(data)
            })
        const dataApi = await dataResponse.json()

  if (dataApi.success) {
      toast.success(dataApi.message)
     
      navigate("/")
      fetchUserDetails()
      fetchUserAddToCart()
      }

 if (dataApi.error) {
        toast.error(dataApi.message)
      }

     


    }




  return (
      <section id="login">
          <div className="mx-auto container p-4">
              <div className="bg-white p-5  w-full max-w-sm mx-auto">
                  <div className="w-20 h-20 mx-auto">
                      <img src={loginIcons} alt="login icon" />
                  </div>


                  <form  className="pt-6 flex flex-col gap-2" onSubmit={handleSubmit}>
                      <div className="grid"> 
                          <label htmlFor="email">Email:</label>
                          <div  className="bg-slate-100 p-2 ">
                              <input
                                  id="email"
                                  type="email"
                                  placeholder="Enter your email"
                                  className="w-full h-full outline-none  bg-transparent"
                                  name="email"
                                  onChange={handleOnChange}
                                  value={data.email}
                              />
                          </div>
                     
                      </div>


                         <div className="grid">
                          <label htmlFor="password">Password :</label>
                          <div  className="bg-slate-100 p-2 flex">
                              <input
                                  type={showPassword ? "text" : "password"}
                                  placeholder="Enter your password"
                                  className="w-full h-full outline-none bg-transparent"
                                value={data.password}
                                  onChange={handleOnChange}
                                  name="password"
                              />
                              <div className="cursor-pointer text-xl" onClick={()=>setShowPassword(preve=>!preve)}>
                                  <span>
                                      
                                      {
                                          showPassword ? (
                                            <FaEye />         
                                          ): (
                                           <FaEyeSlash />     
                                         )
                                      }
                                  
                                     
                                  </span>
                              </div>
                          </div>
                          <Link to={"/forgot-password"} className="block w-fit ml-auto hover:underline hover:text-red-600">
                              Forgot password ?
                          </Link>
                          
                      </div>
 


                    <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 w-full max-w-37.5 rounded-full hover:scale-110 transition-all mx-auto block mt-6 cursor-pointer">Login</button>

                  </form>

                  <p className="my-5">Dont have an account ?  <Link to={"/sign-up"} className= "text-red-600 hover:text-red-700 hover:underline">Sign up</Link></p>                      


              </div>
          </div>
    </section>
  )
}

export default Login
