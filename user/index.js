

import express from 'express'
import http from 'http'
import conectedDb from './db/dbconection.js'
import router from './userroute/userroute.js'
import cookieParser from 'cookie-parser';
import { reabbitData } from './service/rabbit.js';
const app=express()
//const server=http.createServer(app)
reabbitData.connect()
const port=3002
app.use(express.json())
app.use(cookieParser())

app.use("/app/auth",router)

conectedDb().then(()=>{
  app.listen(port,()=>{
   console.log(`surver is running at port:${port}`)    
  })
})






