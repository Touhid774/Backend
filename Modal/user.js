const mongoose = require("mongoose")

const {Schema } = mongoose;

const userSchema = new Schema({

    name:{type:String},
    roll:{type:Number},
    depart_name:{type:String},
    Student_Type:{type:Boolean,default:false},
    images:{type:Array}



})

const User = mongoose.model('User',userSchema);
module.exports = User;