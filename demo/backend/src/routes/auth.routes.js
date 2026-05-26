import express from 'express'
import { RegisterController,Logincontroller ,GetController,Logout} from '../controllers/auth.controller.js'
import Auth from '../middlewares/auth.middleware.js'

const AuthRoutes = express.Router()

AuthRoutes.post("/register",RegisterController)
AuthRoutes.post("/login",Logincontroller)
AuthRoutes.get('/get',Auth,GetController)
AuthRoutes.get("/logout",Logout)

export default AuthRoutes