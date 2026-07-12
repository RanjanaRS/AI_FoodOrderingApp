//This file connects node js with cloudinary ..files will be uploaded and no need to be downlded in cloud ,prevents overload
// and not in project folder and can be  sent to anyone

//accessing part of config.env

const cloudinary=require("cloudinary")
cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})

//to access from anywhere

module.exports=cloudinary   //variable name