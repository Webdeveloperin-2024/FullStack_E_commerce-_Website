import React,{useState,useEffect,useContext} from 'react'
import { useParams,useNavigate } from "react-router-dom"
import SummaryApi from "../common"
import { FaStar } from "react-icons/fa";
import { FaStarHalf } from "react-icons/fa";
import displayINRCurrency from '../helpers/displayCurrency';
import { useCallback } from 'react';
import CategoryWiseProductDisplay from "../components/CategoryWiseProductDisplay"
import addToCart from '../helpers/addToCart';
import Context from '../context';

const ProductDetails = () => {

  const [loading,setLoading] = useState(false)
  const [data, setData] = useState({
    
        productName: "",
        brandName: "",
        category: "",
        productImage: [],
        description: "",
        price: "",
        sellingPrice: ""
        
  })
  const [activeImage,setActiveImage] = useState("")
  const [zoomImageCoordinate, setZoomImageCoordinate] = useState({
    x : 0,
    y : 0
  })

  const [zoomImage,setZoomImage]=useState(false)
  const params = useParams()

  console.log("product id ", params)

  const productImageListLoading = new Array(4).fill(null)
  const { fetchUserAddToCart } = useContext(Context)
  const navigate = useNavigate()
  const fetchProductDetails = async () => {
    
    setLoading(true)
    const response = await fetch(SummaryApi.productDetails.url, {
      method: SummaryApi.productDetails.method,
      headers: {
        "content-type" : "application/json"
      },
      body: JSON.stringify({
        productId : params?.id
      })
    })
    setLoading(false)
    const dataResponse = await response.json()
    setData(dataResponse?.data)
    setActiveImage(dataResponse?.data?.productImage[0])
  }

  console.log("data",data)

  useEffect(() => {
    fetchProductDetails()
  }, [params.id])
  

  const handleMouseEnterProduct = (imageURL) => {
    setActiveImage(imageURL)
  }

  const handleZoomImage = useCallback((e) => {
    setZoomImage(true)
    const { left, top , width ,height}= e.target.getBoundingClientRect()
    console.log("coordinate",left, top , width ,height)
    const x = (e.clientX - left) / width
    const y = (e.clientY - top) / height
    setZoomImageCoordinate({ x, y })
    
  }, [zoomImageCoordinate])
  

  const handleLeaveImageZoom = () => {
  setZoomImage(false)
}

  const handleAddToCart = async (e, id) => {
    await addToCart(e,id)
  fetchUserAddToCart()
  }
  
  const handleBuyProduct = async (e,id) => {
     await addToCart(e,id)
    fetchUserAddToCart()
    navigate("/cart")
  }



  return (

    <div className="container mx-auto p-4">

      <div className="min-h-50 flex flex-col  lg:flex-row gap-4">

        {/**product image */}
        <div className="h-96 flex flex-col lg:flex-row-reverse gap-4">

          <div className="h-75 w-75 lg:h-96 lg:w-96 bg-slate-200 relative p-2">
            <img src={activeImage} className="h-full w-full object-scale-down mix-blend-multiply cursor-pointer" onMouseMove={handleZoomImage } onMouseLeave={handleLeaveImageZoom} />
            {/**product zoom */}

            {
              zoomImage && (
                       <div className="hidden lg:block absolute min-w-125 min-h-100 bg-slate-200 p-1  top-0  -right-127.5 overflow-hidden">
              <div
              className="w-full h-full min-h-100 min-w-125 mix-blend-multiply scale-150 "
                style={{
                  backgroundImage: `url(${activeImage})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition :`${zoomImageCoordinate.x * 100 }%  ${zoomImageCoordinate.y * 100 }%`
              }}
              >

              </div>


          </div>
              )
            }
       

          </div>

          
          <div  className="h-full">
            {
              loading ? (
                <div className="flex gap-2 lg:flex-col overflow-scroll scrollbar-none h-full animate-pulse">
                  {
                     productImageListLoading.map((el,index) => {
                        return (
                       <div className="h-20 w-20 bg-slate-200 rounded" key={"loadingimage"+index}>

                  </div>
                    )
                  })
                  }
                </div>
                

              ) : (
                   <div className="flex gap-2 lg:flex-col overflow-scroll scrollbar-none h-full">
                  {
                  data.productImage.map((imageURL,index)=> {
                        return (
                       <div className="h-20 w-20 bg-slate-200 rounded p-1" key={imageURL}>
                            <img src={imageURL} className="w-full h-full object-scale-down mix-blend-multiply cursor-pointer"
                              onMouseEnter={() => handleMouseEnterProduct(imageURL)}
                              onClick={() => handleMouseEnterProduct(imageURL)}
                            />
                  </div>
                    )
                  })
                  }
                </div>
                  
              )
            }


            </div>
        </div>
        {/** product details*/}

        {
          loading ? (
                        <div className="grid w-full gap-1">
          <p className="bg-slate-200 animate-pulse h-6 lg:h-8  px-2 rounded-full  w-full"></p>
          <h2 className="text-2xl lg:text-4xl font-medium h-6 lg:h-8 bg-slate-200 animate-pulse  w-full"></h2>
          <p className="capitalize text-slate-400 bg-slate-200 animate-pulse h-6 lg:h-8 min-w-25  w-full"></p>
       
          <div className="text-red-600 flex items-center gap-1 bg-slate-200 animate-pulse h-6 lg:h-8 w-full">
           
          </div>

          <div className="flex items-center gap-2 text-xl lg:text-3xl font-medium my-1 h-6 lg:h-8 animate-pulse  w-full">
            <p className="text-red-600 bg-slate-200  w-full"></p>
             <p  className="text-slate-400 line-through bg-slate-200  w-full"></p>
          </div>

          <div className="flex items-center gap-3 my-2  w-full">
            <button className="h-6 lg:h-8 bg-slate-200 rounded animate-pulse  w-full"></button>
            <button className="h-6 lg:h-8 bg-slate-200 rounded animate-pulse  w-full"></button>
          </div>


          <div className=" w-full">
            <p className="text-slate-600 font-medium my-1 h-6 lg:h-8 bg-slate-200 rounded animate-pulse  w-full"></p>
            <p className="h-10 lg:h-12 bg-slate-200 rounded animate-pulse  w-full"></p>
          </div>


        </div>
          ): (
              <div className="flex flex-col gap-1">
          <p className="bg-red-200 text-red-600 px-2 rounded-full w-fit">{data?.brandName }</p>
          <h2 className="text-2xl lg:text-4xl font-medium">{data?.productName}</h2>
          <p className="capitalize text-slate-400">{data?.category}</p>
       
          <div className="text-red-600 flex items-center gap-1">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStarHalf/>
          </div>

          <div className="flex items-center gap-2 text-xl lg:text-3xl font-medium my-1">
            <p className="text-red-600">{displayINRCurrency(data.sellingPrice) }</p>
             <p  className="text-slate-400 line-through">{displayINRCurrency(data.price) }</p>
          </div>

          <div className="flex items-center gap-3 my-2">
            <button className="border-2 border-red-600 rounded px-3 py-1 min-w-30 text-red-600 font-medium hover:bg-red-600 hover:text-white" onClick={(e)=>handleBuyProduct(e,data?._id)}>Buy</button>
            <button className="border-2 border-red-600 rounded px-3 py-1 min-w-30 font-medium text-white bg-red-600 hover:text-red-600 hover:bg-white" onClick={(e)=>handleAddToCart(e,data?._id)}>Add To Cart</button>
          </div>


          <div>
            <p className="text-slate-600 font-medium my-1">Description :</p>
            <p>{data?.description }</p>
          </div>


        </div>
  
          )
        }


      


      </div>


      {
        data.category && (

              <CategoryWiseProductDisplay category={data?.category} heading={"Recommended Product"}/>
        )
      }
         


      
    </div>
  )
}

export default ProductDetails
