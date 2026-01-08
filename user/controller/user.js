

import { User } from "../usermodel/userSecma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { subscribeToQueue } from "../service/rabbit.js";
import EventEmitter from 'events'

const rideEventEmitter = new EventEmitter();

 export const register=async(req,res)=>{

    try {
         const { email, username, password,role } = req.body;
    if (
      !username||
      !email ||
      !password ||
      !role

      
    ) {
      return res.status(400).json({ message: "Please fill required fields" });
    }

 const user=await User.findOne({email})
  if (user) {
      return res
        .status(400)
        .json({ message: "User already exists with this email" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

 const newUser = new User({
        email,
        username,
        password: hashedPassword,
        role
     
      });
      await newUser.save()
     return res.status(201).json({msg:"completed",newUser})

    } catch (error) {
        console.log(error)
    }

}

//LOGIN
export const login=async(req,res)=>{

  try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        };
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                message: "Incorrect username or password",
                success: false
            })
        };
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect username or password",
                success: false
            })
          }
        return res.status(200).json({msg:"login done",token:user.generateToken(),userId:user})
    
  } catch (error) {
    console.log("error",error)   
  }}



//profile

 export const profile=async(req,res)=>{

  try {
    const user=req.user
     
    if(!user){
      return res.status(400).json({msg:"user not found"})
    }
    return res.status(200).json({msg:"profile",user})
  } catch (error) {
    console.log(error)
  }


 }


 export const acceptedRide = async (req, res) => {
    // Long polling: wait for 'ride-accepted' event
    rideEventEmitter.once('ride-accepted', (data) => {
      console.log(data)
        res.send(data);
    });

    // Set timeout for long polling (e.g., 30 seconds)
    setTimeout(() => {
        res.status(204).send();
    }, 30000);
}

subscribeToQueue('ride-accepted', async (msg) => {
    const data = JSON.parse(msg);
    console.log(data)
    rideEventEmitter.emit('ride-accepted', data);
});