


import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()

const rideScema = new mongoose.Schema({

  captain: {
        type: mongoose.Schema.Types.ObjectId,
    },
    user: {
    type: mongoose.Schema.Types.ObjectId,
     required: true
    },
    pickup: {
        type: String,
       required: true
    },
    destination: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: [ 'requested', 'accepted', 'started', 'completed' ],
        default: 'requested'
    },
    
})
rideScema.methods.generateToken=function(){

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

export const Ride = mongoose.model('Ride', rideScema);






