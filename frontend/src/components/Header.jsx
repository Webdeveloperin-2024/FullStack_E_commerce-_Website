import React,{useState,useContext} from 'react'
import Logo from "./Logo"
import { GrSearch } from "react-icons/gr";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { Link , useNavigate,useLocation } from 'react-router-dom';
import { useSelector ,useDispatch} from "react-redux"
import SummaryApi from '../common';
import {toast }from "react-toastify"
import { setUserDetails } from "../store/userSlice"
import ROLE from "../common/role"
import Context from "../context"


const Header = () => {

  const user = useSelector(state => state?.user?.user)
  const dispatch = useDispatch()
  const [menuDisplay, setMenuDisplay] = useState(false)
  const context = useContext(Context)
  const navigate = useNavigate()
  const searchInput = useLocation()
  const URLSearch = new URLSearchParams(searchInput?.search)
  const searchQuery = URLSearch.getAll("q")
  // const [search,setSearch]=useState(searchInput?.search?.split("=")[1])
  const [search,setSearch] = useState(searchQuery)
 // console.log("searchinput",searchInput?.search?.split("=")[1])
  console.log("user header", user)
  


  const handleLogout = async () => {
    const fetchData = await fetch(SummaryApi.logout_user.url, {
      method: SummaryApi.logout_user.method,
      credentials :"include"
    })

    const data = await fetchData.json()

    if (data.success) {
      toast.success(data.message)
      dispatch(setUserDetails(null))
      navigate("/")
    }
  
    if (data.error) {
      toast.error(data.message)
    }
  
}

 console.log("header add to cart count", context) 
  
  const handleSearch = (e) => {
    const { value } = e.target
    setSearch(value)
    if (value) {
    navigate(`/search?q=${value}`)
    } else {
      navigate("/search")
  }
}

  return (
    <header className="h-16 shadow-md bg-white fixed w-full z-40">
      <div className="h-full container mx-auto flex items-center px-4 justify-between"> 
        <div className="">
           <Link to={"/"}> <Logo w={90} h={50 } /></Link>  
          
        </div>
        {/* search*/}
        <div className="hidden lg:flex items-center max-w-sm w-full justify-between border border-neutral-200 pl-2 rounded-full focus-within:shadow ">
          <input type="text" placeholder="search product here..." className="w-full outline-none " onChange={handleSearch} value={search} />
          <div className="text-lg min-w-12.5  h-8 bg-red-600 flex items-center justify-center rounded-r-full text-white">
            <GrSearch  />
          </div>
        </div>

        
        {/*user icons and cart*/}
        <div  className="flex items-center gap-7">

          <div className="relative  flex justify-center">

            {
              user?._id && (

                      <div className="text-3xl cursor-pointer relative flex justify-center"  onClick={()=>{setMenuDisplay(preve=>!preve)}}>
            
            {
              user?.profilePic ? (
                <img src={user?.profilePic} className="w-10 h-10 rounded-full" alt={user?.name } />
              ) : (
                    <FaRegCircleUser />
              )
          }

            
            </div>
            
              )
            }

        

            {
              menuDisplay && (

                 <div className="absolute bg-white bottom-0 top-11 h-fit p-2 rounded shadow-lg hidden md:block" >
                  <nav>
                    
                    {
                      user?.role === ROLE.ADMIN && (
                        <Link to={"/admin-panel/all-products"} className="whitespace-nowrap hidden md:block hover:bg-slate-100 p-2" onClick={() => { setMenuDisplay(preve => !preve) }}>Admin Panel</Link>
                      )
                    }

                    
            </nav>
                </div>
                
              )
            }
           
        </div>
          

          {
            user?._id && (
                  <Link to={"/cart"} className="text-2xl relative">
            <span>  <FaShoppingCart /> </span>
            
              
                
            <div className="bg-red-600 text-white w-5 h-5 rounded-full p-1 flex items-center justify-center absolute -top-2 -right-3">
              <p className="text-xs">{context?.cartProductCount}</p>
            </div>
              
            



          </Link>
            )
          }
        

          {/**login  */}
          <div>
            {
              user?._id  ? (
                <button  onClick={ handleLogout}  className="px-3 py-1 bg-red-600 rounded-full text-white hover:bg-red-700 hover:cursor-pointer">Logout</button>
              ) : (
             <Link to={"/login"} className="px-3 py-1 bg-red-600 rounded-full text-white hover:bg-red-700">Login</Link>
              )
          }


           
        </div>

        </div>


      </div>
   </header>
  )
}

export default Header
