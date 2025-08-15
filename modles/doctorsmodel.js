const mongoose = require("mongoose");

const doctorSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  image: { type: String, required: true },
  Speciality: { type: String, required: true },
  degree: { type: String, required: true },
  experience: { type: String, required: true },
  about: { type: String, required: true },
  address: { type: Object, required: true },
  fees: { type: Number, required: true },
  available: { type: Boolean, default: true },
  date: { type: Number, required: true },
  slots_booked: { type: Object, default: {} },
},{minmize:false});

const doctorModel = mongoose.model("doctorsModel",doctorSchema)

module.exports=doctorModel
