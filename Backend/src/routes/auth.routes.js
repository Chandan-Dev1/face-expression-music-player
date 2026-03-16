const express = require('express')
const authRoutes = express.Router()
const authController = require('../controller/auth.controller')
const authMiddleware = require('../middlewares/auth.middleware')

authRoutes.post('/register',authController.registerUser)
authRoutes.post('/login',authController.loginUser)
authRoutes.get('/get-me',authMiddleware.AuthUser,authController.getMe)
authRoutes.get('/logout',authController.loginUser)

module.exports=authRoutes