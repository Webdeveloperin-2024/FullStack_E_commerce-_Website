import React from 'react'
import CANCELIMAGE from "../assets/cancel.png"
import {Link} from "react-router-dom"


const Cancel = () => {


  return (

    <div className=" bg-slate-200 w-full max-w-md  mx-auto p-4 flex flex-col gap-8 justify-center items-center m-2">
      

      <img
        src={CANCELIMAGE }
        width={150}
        height={150}
      />
      <p className="text-red-600 font-bold text-xl">Payment Cancel</p>
    <Link  to={"/cart"}   className="py-2 px-3 mt-5 border-2 border-red-600 rounded font-semibold text-red-600 hover:bg-red-600 hover:text-white cursor-pointer">Go To Cart</Link>
    </div>

  )
}

export default Cancel
