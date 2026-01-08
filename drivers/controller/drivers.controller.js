


import { Driver } from "../model/driversScema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { subscribeToQueue } from "../service/rabbit.js";
const pendingRequests = [];

 export const register=async(req,res)=>{

    try {
         const { email, username, password,role } = req.body;
    if (
      !username||
      !email ||
      !password 
    ) {
      return res.status(400).json({ message: "Please fill required fields" });
    }
 const user=await Driver.findOne({email})
  if (user) {
      return res
        .status(400)
        .json({ message: "User already exists with this email" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

 const newUser = new Driver({
        email,
        username,
        password: hashedPassword,
        
     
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
        const user = await Driver.findOne({ email })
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
  }}


  export const toggleAvailability = async (req, res) => {
    try {
        const captain = await Driver.findById(req.user._id);
        captain.isAvailable = !captain.isAvailable;
        await captain.save();
        res.send(captain);
    } catch (error) {

        res.status(500).json({ message: error.message });
    }
}

export const waitForNewRide = async (req, res) => {
    // Set timeout for long polling (e.g., 30 seconds)
    req.setTimeout(30000, () => {
        res.status(204).end(); // No Content
    });

    // Add the response object to the pendingRequests array
    pendingRequests.push(res);
};



 subscribeToQueue("new-ride", (data) => {
 // console.log(JSON.parse(data))
    const rideData = JSON.parse(data);
      console.log(rideData)
    // // Send the new ride data to all pending requests
     pendingRequests.forEach(res => {
     res.json(data);
    });
   
    // // Clear the pending requests
    pendingRequests.length = 0;
});

















