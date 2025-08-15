const validator = require("validator")
const bcrypt = require("bcrypt");
const doctorModel = require("../modles/doctorsmodel");
const cloudinary = require("cloudinary").v2
const addDoctors = async(req,res)=>{
    try {
        const {name,email,password,fees,address,about,experience,degree,Speciality} = req.body;
        const imageFile = req.file
        console.log({name,email,password,fees,address,about,experience,degree,Speciality},imageFile)

        if(!name || !email || !password || !fees || !address || !about || !experience || !degree || !Speciality){
            return res.status(400).send({success:false ,message:"Missing Details "})
        }


// checking email
if(!validator.isEmail(email)){
    res.status(400).send({success:false, message:"enter a valid email"})
}

// checking password
if (password.length < 8) {
    return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
}
// hashed password

const hashedPassword = await bcrypt.hash(password,10)


const imageUpload = await cloudinary.uploader.upload(imageFile.path,{resource_type:"image"})

const imageUrl = imageUpload.secure_url

const doctorData = {
    name,
    email,
    password:hashedPassword,
    image:imageUrl,
    address:JSON.parse(address),
    Speciality,
    degree,
    experience,
    fees,
    about,
          available: true,

    date :Date.now()

}
const newDoctor = new doctorModel(doctorData)
  await newDoctor.save()
res.status(200).json({
    success: true,
    message: "Doctor added successfully",
    data: newDoctor
});

    } catch (error) {
        console.log(error)
        res.status(400).send({success:false,message:error.message})
    }
}


// get all doctors 
const allDoctors = async (req,res)=>{
    try{
        const doctors = await doctorModel.find({}).select('-password')
        res.json({success:true,doctors})
    } catch (error) {
        console.log(error)
        res.status(400).send({success:false,message:error.message})
    }
}
module.exports={addDoctors,allDoctors}