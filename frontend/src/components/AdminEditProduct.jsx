import React, { useState} from 'react'
import { IoClose } from "react-icons/io5";
import productCategory from "../helpers/productCategory"
import { FaCloudUploadAlt, FaDatabase } from "react-icons/fa";
import uploadImage from "../helpers/uploadImage"
import DisplayImage from "../components/DisplayImage"
import { MdDelete } from "react-icons/md";
import SummaryApi from '../common';
import {toast } from "react-toastify"

const AdminEditProduct = ({ onClose ,productData,fetchdata }) => {

    const [data, setData] = useState({
            ...productData,
            productName: productData?.productName,
            brandName: productData?.brandName,
            category: productData?.category,
            productImage: productData?.productImage || [],
            description: productData?.description,
            price: productData?.price,
            sellingPrice : productData?.sellingPrice
            
        })
        const [openFullScreenImage,setOpenFullScreenImage]= useState(false)
       const [fullScreenImage,setFullScreenImage] = useState("")
    
        const handleOnChange = (e) => {
            const { name, value } = e.target
            
            
            setData((preve) => {
                return {
                    ...preve,
                    [name]:value
                    
                }
            })
    
        }
    
    
        const handleUploadProduct = async(e) => {
            const file = e.target.files[0]
            
            console.log("file", file)
            
            const uploadImageCloudinary = await uploadImage(file)
    
    
            setData((preve) => {
                return {
                    ...preve,
                    productImage : [...preve.productImage ,uploadImageCloudinary.url]
                }
            })
    
    
    
    
    
    
            console.log("upload Image", uploadImageCloudinary.url)
    
    
        }
    
        const handleDeleteProductImage = async (index) => {
            console.log("image index", index)
            
            const newProductImage = [...data.productImage]
            newProductImage.splice(index, 1)
            
             setData((preve) => {
                return {
                    ...preve,
                    productImage : [...newProductImage]
                }
             })
            
    
        }
    
        const handleSubmit = async (e) => {
            e.preventDefault()
            console.log("data", data)
            
            const response = await fetch(SummaryApi.updateProduct.url, {
                method: SummaryApi.updateProduct.method,
                credentials: "include",
                headers: {
                    "content-type" : "application/json"
                },
                body : JSON.stringify(data)
            })
    
            const responseData = await response.json()
    
            if (responseData.success) {
                toast.success(responseData?.message)
                onClose()
                fetchdata()
            }
    
             if (responseData.error) {
                toast.error(responseData?.message)
            }
    }
    
    

    return (
      
    <div className="fixed bottom-0 right-0 top-0 left-0 flex justify-center">
       
            <div className="fixed bg-slate-200/35 w-full h-full top-0 right-0 left-0 bottom-0 flex items-center justify-center">
                <div className="bg-white p-4 rounded w-full max-w-2xl h-full max-h-[80%] overflow-hidden">
    
                    <div className="flex justify-between items-center pb-3 ">
                        <h2 className="font-bold text-lg">Edit Product</h2>
                        <div className="w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer" onClick={onClose}>
                            <IoClose />
                        </div>
                    </div>
    
                    <form className="grid p-4 gap-2 overflow-y-scroll h-full pb-5 " onSubmit={handleSubmit}>
                        <label htmlFor="productName">Product Name :</label>
                        <input
                            type="text"
                            id="productName"
                            name="productName"
                            placeholder="enter product name"
                            value={data.productName}
                            onChange={handleOnChange}
                            className="p-2 bg-slate-100 border-slate-100   outline-none rounded"
                            required
                        />
    
                            <label htmlFor="brandName" className="mt-3">Brand Name :</label>
                            <input
                            type="text"
                            id="brandName"
                            name="brandName"
                            placeholder="enter product brands name"
                            value={data.brandName}
                            onChange={handleOnChange}
                            className="p-2 bg-slate-100 border-slate-100 rounded"
                             required
                        />
    
    
                              <label htmlFor="category" className="mt-3">Category :</label>
                          
                        <select name="category" id="category" value={data.category} onChange={handleOnChange}     required           className="p-2 bg-slate-100 border-slate-100 text-slate-500 rounded outline-none">
                             <option value={""} >Select category</option>
                                 {
                                productCategory.map((el,index) => {
                                    return (
                                        <option value={el.value} key={el.value+index}>{el.label }</option>
                                        )
                                    })
                                }
                        </select>
                        
                        <label htmlFor="productImage" className="mt-3">Product Image :</label>
                        <label htmlFor="uploadImageInput">
                        <div className="p-2 bg-slate-100 border-slate-100 rounded h-32 w-full flex justify-center items-center cursor-pointer">
                            
                                   <div className="text-slate-500 flex flex-col justify-center items-center gap-2">
                                     <span className="text-4xl"> <FaCloudUploadAlt /></span>
                                    <p className="text-sm">Upload Product Image</p>
                                    <input type="file" id="uploadImageInput" className="hidden" onChange={handleUploadProduct } />
                          </div>
                       
                        </div>
                          </label>
                        
                            
                                <div>
                                    { data?.productImage[0] ? (
                                <div className="flex items-center gap-2">
                                    {
                                         data.productImage.map((el,index) => {
                                             return (
                                            <div className="relative group">
                                            <img
                                                src={el}
                                                alt={el}
                                                width={80}
                                                height={80}
                                                className="bg-slate-100 border cursor-pointer"
                                                onClick={() => {
                                                    setOpenFullScreenImage(true)
                                                    setFullScreenImage(el)
                                                }}
                                                     />
                                                     <div className="absolute bottom-0 right-0 p-1 bg-red-500 text-white rounded-full cursor-pointer hidden group-hover:block" onClick={()=>handleDeleteProductImage(index)}>
                                                         < MdDelete/>
                                                     </div>
    
                                                     </div>
                                        )
                                    })
                                    }
                                   </div>
                             
                              )  : (
                                   <p className="text-red-600 text-xs">*Please upload product image</p>     
                                )
                            }
    
    
    
                        </div> 
                         <label htmlFor="price" className="mt-3">Price :</label>
                               <input
                            type="number"
                            id="price"
                            name="price"
                            placeholder="enter price please"
                            value={data.price}
                            onChange={handleOnChange}
                            className="p-2 bg-slate-100 border-slate-100 rounded"
                             required
                        />
    
                            <label htmlFor="sellingPrice" className="mt-3">Selling Price :</label>
                               <input
                            type="number"
                            id="sellingPrice"
                            name="sellingPrice"
                            placeholder="enter selling Price please"
                            value={data.sellingPrice}
                            onChange={handleOnChange}
                            className="p-2 bg-slate-100 border-slate-100 rounded"
                             required
                        /> 
    
                            <label htmlFor="description" className="mt-3">Description :</label>
                        <textarea
                            name="description"
                            id="description"
                            row={3}
                            className="h-28 bg-slate-100  border-slate-100 resize-none p-1"
                            placeholder="enter product description"
                            onChange={handleOnChange}
                            value={data.description}
                        >
                            
                            </textarea>
    
    
    
                        <button className="px-3 py-2 bg-red-600 text-white mb-10 hover:bg-red-700">Update Product</button>
                       
                    </form>
    
                    
     
                </div> 
    
                {/* Display image*/}
                {
                    openFullScreenImage && (
                         <DisplayImage onClose={()=>setOpenFullScreenImage(false)} imgUrl={fullScreenImage} />
                    )
                }
               
         
        </div>
    </div>
  )
}

export default AdminEditProduct


