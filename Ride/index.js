

import express from 'express'
import http from 'http'
import conectedDb from './db/dbconnection.js'
import router from './routes/rideRoute.js'
import bodyParser from 'body-parser'
import { rabbitdata } from './service/rabbit.js'
const app=express()
rabbitdata.connect()
//const server=http.createServer(app)
const port=3004


app.use(bodyParser.json())
app.use("/app/auth",router)

conectedDb().then(()=>{
  app.listen(port,()=>{
   console.log(`surver is running at port:${port}`)    
  })
})



