import React, { useState } from "react";
import loginIcons from "../assets/signin.gif";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import imageTobase64 from "../helpers/imageTobase64";
import SummaryApi from "../common"
import {toast} from "react-toastify"
import { useNavigate } from "react-router-dom"



const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    profilePic: "",
  });
const navigate = useNavigate()
  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setData((preve) => {
      return {
        ...preve,
        [name]: value,
      };
    });
  };
  console.log("data login", data);

  const handleSubmit =async (e) => {
    e.preventDefault();

    if (data.password === data.confirmPassword) {
      
         const dataResponse = await fetch(SummaryApi.signUP.url, {
           method: SummaryApi.signUP.method,
           credentials:"include",
      headers: {
        "content-type" : "application/json"
      },
      body : JSON.stringify(data)
    })

      const dataApi = await dataResponse.json()
      
      if (dataApi.success) {
        toast.success(dataApi.message)
        navigate("/login")
      }

 if (dataApi.error) {
        toast.error(dataApi.message)
      }

     
    console.log("data",dataApi)
  
    } else {
       toast.error("check your password and confirm password")
      

    }

   







  };

  const handleUploadPic = async (e) => {
    const file = e.target.files[0];
    const imagePic = await imageTobase64(file);

    console.log("file", file);
    console.log("imagePic", imagePic);

    setData((preve) => {
      return {
        ...preve,
        profilePic: imagePic,
      };
    });
  };

  return (
    <section id="signup">
      <div className="mx-auto container p-4">
        <div className="bg-white p-5  w-full max-w-sm mx-auto">
          <div className="w-20 h-20 mx-auto relative overflow-hidden rounded-full ">
            <div>
              <img src={data.profilePic || loginIcons} alt="login icon" />
            </div>

            <form>
              <label htmlFor="uploadphoto">
                <div className="text-xs  bg-slate-200/80  cursor-pointer pb-4 pt-2 py-4 text-center absolute bottom-0 w-full ">
                  Upload photo
                </div>
                <input
                  id="uploadphoto"
                  type="file"
                  className="hidden"
                  onChange={handleUploadPic}
                />
              </label>
            </form>
          </div>

          <form className="pt-6 flex flex-col gap-2" onSubmit={handleSubmit}>
            <div className="grid">
              <label htmlFor="name">Name :</label>
              <div className="bg-slate-100 p-2">
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full h-full outline-none  bg-transparent"
                  name="name"
                  required
                  onChange={handleOnChange}
                  value={data.name}
                />
              </div>
            </div>

            <div className="grid">
              <label htmlFor="email">Email:</label>
              <div className="bg-slate-100 p-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-full outline-none  bg-transparent"
                  name="email"
                  required
                  onChange={handleOnChange}
                  value={data.email}
                />
              </div>
            </div>

            <div className="grid">
              <label htmlFor="password">Password :</label>
              <div className="bg-slate-100 p-2 flex">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full h-full outline-none bg-transparent"
                  value={data.password}
                  required
                  onChange={handleOnChange}
                  name="password"
                />
                <div
                  className="cursor-pointer text-xl"
                  onClick={() => setShowPassword((preve) => !preve)}
                >
                  <span>{showPassword ? <FaEye /> : <FaEyeSlash />}</span>
                </div>
              </div>
            </div>

            <div className="grid">
              <label htmlFor="confirmPassword">Confirm password :</label>
              <div className="bg-slate-100 p-2 flex">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Enter your  confirm password"
                  className="w-full h-full outline-none bg-transparent"
                  value={data.confirmPassword}
                  onChange={handleOnChange}
                  required
                  name="confirmPassword"
                />
                <div
                  className="cursor-pointer text-xl"
                  onClick={() => setShowConfirmPassword((preve) => !preve)}
                >
                  <span>
                    {showConfirmPassword ? <FaEye /> : <FaEyeSlash />}
                  </span>
                </div>
              </div>
            </div>

            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 w-full max-w-37.5 rounded-full hover:scale-110 transition-all mx-auto block mt-6 cursor-pointer">
              Sign up
            </button>
          </form>

          <p className="my-5">
            Already have an account ?{" "}
            <Link
              to={"/login"}
              className="text-red-600 hover:text-red-700 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
