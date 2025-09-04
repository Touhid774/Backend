
const mongoose = require("mongoose")

const {Schema} = mongoose

const CategorySchema = new Schema({
    name:{type:String},
    description:{type:String},
    image:{type:Array},

})
const Category = mongoose.model("Category",CategorySchema);
module.exports = Category