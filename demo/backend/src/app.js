import express from 'express'
import cookieparser from 'cookie-parser'
import AuthRoutes from './routes/auth.routes.js'

const app = express()
app.use(express.json())
app.use(cookieparser())


app.use("/api/auth",AuthRoutes)

export default app