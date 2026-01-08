

import express from 'express'
import { createRide,acceptRide } from "../rideControler/rideHandel.js";

import { userAuth,driverAuth } from "../middlewares/isAuthenticated.js";
const router=express.Router()
router.post('/create-ride',userAuth,createRide)
router.post('/accept-ride',driverAuth,acceptRide)

export default router










