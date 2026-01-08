
import express from 'express'
import http from 'http'
import conectedDb from './db/dbconection.js'
import router from './routes/driver.routes.js'
import { rabbitdata } from './service/rabbit.js'
//import router from './userroute/userroute.js'

const app=express()
rabbitdata.connect()
//const server=http.createServer(app)
const port=3003

app.use(express.json())

app.use("/app/auth",router)

conectedDb().then(()=>{
  app.listen(port,()=>{
   console.log(`surver is running at port:${port}`)    
  })
})

