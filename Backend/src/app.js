require('dotenv').config()
const express = require('express')
const app = express()
const cookie= require('cookie-parser')
const authRoutes = require('../src/routes/auth.routes')
const cors = require('cors')

app.use(express.json())
app.use(cookie())
app.use(cors({
    origin: "http://localhost:5173",
    credentials:true
}))

app.use('/auth/api',authRoutes)



module.exports=app