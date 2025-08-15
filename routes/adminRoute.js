const express = require("express");
const upload = require("../middleware/multer.js");
const addDoctors = require("../controller/adminControllers.js")


const adminRoute = express.Router();

adminRoute.post("/add-doctor",upload.single("image"),addDoctors.addDoctors)
adminRoute.get("/all-doctors",addDoctors.allDoctors)

module.exports = {adminRoute}