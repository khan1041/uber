

import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()

const driverSchema = new mongoose.Schema({

    username:{
      type:String,
     // required:true,
      unique:true
    },
     email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
     role:{
    type:String,
    enum:["driver"],
    default:"driver"
  
  },
      isAvailable: {
        type: Boolean,
        default: false
    },

    
},{timestamps:true});

driverSchema.methods.generateToken=function(){

    try {
     return jwt.sign({
   
      userId:this._id.toString(),
      email:this.email,
      //isAdmin:this.isAdmin
      // nid:this.nid
     },
     
   process.env. JWT_SECRECT_KEY,
   {
     expiresIn:"30d"
   }
   
   )
    } catch (error) {
     console.log(error)
    }
   
   }

export const Driver = mongoose.model('Driver',driverSchema);














