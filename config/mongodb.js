const mongoose = require("mongoose");
require("dotenv").config()
const mongourl = process.env.MONGO_URL
console.log(mongourl)
const connectDB = async ()=>{
    await mongoose.connect(mongourl).then(()=>{
        console.log("connected to DB")
    }).catch((err)=>{
        console.log(err)
    })
}
module.exports= connectDB