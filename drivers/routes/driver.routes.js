
import express from 'express'
//import { register,login,userdata,getOtherUsers,logout} from '../controller/Usercontoler.js'
import { register,login,profile,waitForNewRide,toggleAvailability } from '../controller/drivers.controller.js'
import { isAuthenticated } from '../middlewares/isAuthenticated.js'
const router=express.Router()
router.post('/register',register)
router.post('/login',login)
router.get('/profile',isAuthenticated,profile)
router.get("/new-ride",isAuthenticated,waitForNewRide)
router.patch("/toggle-availability",isAuthenticated,toggleAvailability)


export default router




