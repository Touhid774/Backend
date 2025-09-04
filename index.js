const express = require("express");
const User = require("./Routes/user")
const Categories = require("./Routes/category")
const bodyParser = require('body-parser')
const mongoose = require("mongoose")
const app = express()
const port = 3333
app.use(bodyParser.json());


mongoose.connect('mongodb://127.0.0.1:27017/ecom');
// For Support Cross Origin Request
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin","*"); // '*' for any
  res.header("Access-Control-Allow-Credentials", true);
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, Authorization"
  );

  if (req.method === "OPTIONS") {
    res.header("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE");
    return res.status(200).json({});
  }

  next();
});


app.use("/user",User)
app.use("/categories",Categories)


app.listen(port ,()=>{
    console.log(`Api running ${port}`)
})





