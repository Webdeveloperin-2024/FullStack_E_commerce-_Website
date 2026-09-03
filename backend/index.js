const express = require("express")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const helmet = require("helmet")
require("dotenv").config()
const connectDB = require("./config/db")

const router = require("./routes")



const app = express()
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials : true
}
))
app.use(helmet({
    crossOriginResourcePolicy:false
}))

app.use(express.json())
app.use(cookieParser ())
app.use("/api", router)








const PORT =  process.env.PORT ||  8080


connectDB().then(() => {
    app.listen(PORT, () => {
         console.log("connect to DB ")
    console.log("server is runnin")
})

 })
