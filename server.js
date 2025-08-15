const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); // هنحتاجه للموديل
const connectDB = require("./config/mongodb");
const cloudinaryConnect = require("./config/cloudinary")
const adminRoute = require("./routes/adminRoute")
const app = express();
const port = process.env.port 
console.log(port)
// connect to DB
connectDB();
// connect to cloudinary
cloudinaryConnect();


// middleware
app.use(express.json());
app.use(cors());


// api
app.use("/api/admin",adminRoute.adminRoute)


app.get("/", async (req, res) => {
    

    res.send("✅ Document added & Welcome!");
});

app.listen(port, () => {
    console.log("server started");
});
