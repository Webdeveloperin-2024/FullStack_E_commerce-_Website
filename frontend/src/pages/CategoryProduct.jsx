
import React, {useState , useEffect } from 'react'
import {  useLocation ,useNavigate } from "react-router-dom"
import productCategory from "../helpers/productCategory"
import VerticalCard from "../components/VerticalCard"
import SummaryApi from "../common"

const CategoryProduct = () => {

//const params= useParams()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const urlSearch = new URLSearchParams(location.search)
  const urlCategoryListinArray = urlSearch.getAll("category")

const urlCategoryListObject = {}  // hinweis zu input type:checkbox
  urlCategoryListinArray.forEach(el => {
  urlCategoryListObject[el] = true  //checked
})


  console.log("urlCategoryListinArray",urlCategoryListinArray)
  console.log("urlCategoryListObject",urlCategoryListObject)
  const [selectCategory,setSelectCategory] = useState(urlCategoryListObject)
  const [filterCategoryList, setFilterCategoryList] = useState([])
  const [sortBy,setSortBy] = useState("")
  
  console.log("sortby",sortBy)

   // console.log("category", params)
   // console.log("categoryname",params.categoryName)
  //     {params.categoryName}
  
  const fetchData = async () => {
    setLoading(true)
    const response = await fetch(SummaryApi.filterProduct.url, {
      method: SummaryApi.filterProduct.method,
      headers: {
        "content-type" : "application/json"
      },
      body: JSON.stringify({
        category : filterCategoryList
      })
    })

    const dataResponse = await response.json()
    setLoading(false)
    setData(dataResponse?.data || [] )
    console.log(dataResponse)
  }
  
  const handleSelectCategory = (e) => {
    console.log("e",e.target)
    const { name, value, checked } = e.target


    setSelectCategory((preve) => {
      return {
        ...preve,
        [value] : checked
      }
    })
    
   console.log("selected category", name,value,checked)
  }
  console.log("selectCategory", selectCategory)
  
  useEffect(() => {
    fetchData()
},[filterCategoryList])




  useEffect(() => {
    const arrayofCategory = Object.keys(selectCategory).map((categorykeyName)=> {
      console.log("arrayofcategory", categorykeyName)
      if (selectCategory[categorykeyName]) {
        return categorykeyName
      }

      return null
    }).filter(el => el  !== null)

    setFilterCategoryList(arrayofCategory)

    // format for url change when  change on the checkbox

    const urlFormat = arrayofCategory.map((el,index) => {
      if ((arrayofCategory.length - 1) === index) {   //Ist das aktuelle Element das letzte im Array?
        return `category=${el}`
      }
      return `category=${el}&&`
    })

    console.log("urlFormat",urlFormat)
    navigate("/product-category?"+urlFormat.join(""))
    console.log("selected c",arrayofCategory)
  }, [selectCategory])
  

  const handleOnChangeSortBy = (e) => {
    const { value } = e.target
      setSortBy(value)
    if (value === "asc") {
      setData(preve=>preve.sort((a,b)=>a.sellingPrice - b.sellingPrice))
    }

    if (value === "dsc") {
      setData(preve=>preve.sort((a,b)=>b.sellingPrice - a.sellingPrice))
    }
  }

  useEffect(()=>{},[sortBy])

  return (


    <div className="container mx-auto p-4">

      {/*desktop version */}
     
      <div  className="hidden lg:grid grid-cols-[200px_1fr]">
         {/**left side  */}
        <div className="bg-white p-2 min-h-[calc(100vh-120px)] overflow-y-scroll">
          
          {/**sort by price */}
          <div className="">
            <h3 className="text-base uppercase font-medium text-slate-500 border-b pb-1 border-slate-300">sort by</h3>
       
            <form className="text-sm flex flex-col gap-2 py-2">

              <div className="flex items-center gap-3" >
                <input type="radio" name="sortBy" value={"asc"} onChange={handleOnChangeSortBy} checked={sortBy === "asc"}/>
                <label htmlFor="sortBy">Price - Low to High</label>
              </div>

                <div className="flex items-center gap-3">
                <input type="radio" name="sortBy" value={"dsc"} onChange={handleOnChangeSortBy} checked={sortBy === "dsc"}/>
                <label htmlFor="sortBy">Price - Hight to Low</label>
              </div>

            </form>
       
       
       
          </div>

          {/**dort by category */}
           <div className="">
            <h3 className="text-base uppercase font-medium text-slate-500 border-b pb-1 border-slate-300">category :</h3>
       
            <form className="text-sm flex flex-col gap-2 py-2">
              {
                productCategory.map((categoryName,index) => {
                  return (
                    <div key={"categoryproduct"+index} className="flex items-center gap-3">
                      <input type="checkbox" name ={"category"} id={categoryName?.value} checked={selectCategory[categoryName?.value]} value={categoryName?.value} onChange={handleSelectCategory}     />
                      <label htmlFor={categoryName?.value}>{categoryName?.label}</label>
                    </div>
                  )
                }) 
            }
            </form>
       
       
       
          </div>



      
        </div>

      {/**right side */}
        <div className="px-4">
          <p className="font-medium text-slate-800 text-lg my-2">Search Resault : {data.length}</p>


          <div className=" min-h-[calc(100vh-120px)] overflow-y-scroll max-h-[calc(100vh-120px)]" >
             {
            
            data.length !== 0  && (
          <VerticalCard   data={data}   loading={loading} />
            )



       //     params?.categoryName && (
         //     <CategoryWiseProductDisplay  category={params?.categoryName}  heading={"recommended"}                />
         //   )
        }
         </div>
      </div>
     </div>
 
    </div>
  )
}

export default CategoryProduct




