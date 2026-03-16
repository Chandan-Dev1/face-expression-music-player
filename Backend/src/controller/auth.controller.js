const UserModel = require('../model/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const blacklistModel = require('../model/blacklist.model')
const redis = require('../config/cache')


async function registerUser(req, res) {
    const { username, email, password } = req.body

    const isAlreadyExistes = await UserModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if (isAlreadyExistes) {
        return res.status(400).json({
            message: "user with the same username  and email is already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await UserModel.create({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        {
            id: user._id,
            username: user.username
        }, 
        process.env.JWT_SECRET,
        { expiresIn: '3d' }
    )

    res.cookie("token", token)

    res.status(201).json({
        message:"user register successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            
        }
    })
}

async function loginUser(req,res) {
    const { username, email, password } = req.body

    console.log(req.body)

    const user = await UserModel.findOne({
        $or:[
          { email },
        { username }
        ]
    }).select("+password")

    if(!user){
        return res.status(400).json({
            message: "invalid credentail"
        })
    }

    const isMatch = await bcrypt.compare(password,user.password)
    
    if(!isMatch){
        return res.status(400).json({
            message:"invalid credential"
        })
    }
    

    const token = jwt.sign(
        {id:user._id,
        username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:'3d'}
    )

    res.cookie("token",token)

    res.status(200).json({
        message: "user Login successfully ",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

async function getMe(req,res){
    const user = await UserModel.findById(req.user.id)

    res.status(200).json({
        message: "user fatched successfullly ..",
        user
    })

}

async function logoutUser(req, res) {

    const token = req.cookies.token

    res.clearCookie("token")
    
   await redis.set(token,Date.new().toString())

    res.status(200).json({
        message: "logout successfully."
    })
      
}


module.exports = { 
    registerUser,
    loginUser,
    getMe,
    logoutUser
 }