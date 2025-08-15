const cloudinary = require("cloudinary").v2
require("dotenv").config()
const cloudinaryName = process.env.CLOUDINARY_NAME
const cloudinaryKey = process.env.CLOUDINARY_KEY
const secreteKey = process.env.CLOUDINARY_SECRETE_KEY

const connectCloudinary = async()=>{
    cloudinary.config({
        cloud_name:cloudinaryName,
        api_key:cloudinaryKey,
        api_secret:secreteKey

    })
}

module.exports= connectCloudinary