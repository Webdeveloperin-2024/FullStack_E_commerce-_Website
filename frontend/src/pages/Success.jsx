import React,{useEffect} from 'react'
import SUCCESSIMAGE from "../assets/success.png"
import {Link} from "react-router-dom"
import SummaryApi from "../common/index"

const Success = () => {

useEffect(() => {

    const clearCart = async () => {

        await fetch(SummaryApi.clearCart.url, {
            method: SummaryApi.clearCart.method,
            credentials: "include"
        })

    }

    clearCart()

}, [])

  return (

    <div className=" bg-slate-200 w-full max-w-md  mx-auto p-4 flex flex-col gap-8 justify-center items-center m-2">
      

      <img
        src={SUCCESSIMAGE}
        width={150}
        height={150}
      />
      <p className="text-green-600 font-bold text-xl">Payment Successfully</p>
    <Link  to={"/"}   className="py-2 px-3 mt-5 border-2 border-green-600 rounded font-semibold text-green-600 hover:bg-green-600 hover:text-white cursor-pointer">Go To Home</Link>
    </div>

  )
}

export default Success
