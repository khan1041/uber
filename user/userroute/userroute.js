
import express from 'express'
//import { register,login,userdata,getOtherUsers,logout} from '../controller/Usercontoler.js'
import { register,login,profile,acceptedRide } from '../controller/user.js'
import {isAuthenticated} from '../middlewares/isAuthenticated.js'

const router=express.Router()
router.post('/register',register)
router.post('/login',login)
router.get('/profile',isAuthenticated,profile)
router.patch('/accepted-ride',isAuthenticated,acceptedRide)

export default router






