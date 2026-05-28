import UserModel from "../models/user.model.js";
import bcryptjs from 'bcryptjs'
import jwt  from 'jsonwebtoken'
import Blacklist from "../models/blacklist.js";
import redis from "../config/cache.js";




 export async function RegisterController(req,res) {
    const {username,email,password}=req.body

    const isUserExist = await UserModel.findOne({
        $or:[{username},{email}
        ]
    })

    if(isUserExist){
        return res.status(401).json({
            message:"username is already exist "
        })
    }

    const hash = await bcryptjs.hash(password,10)

    const user = await UserModel.create({
        username,
        email,
        password:hash
    })

    const token = jwt.sign(
        {id:user._id,
         username:user.username,
         },
        process.env.JWT_SECRET
    )

    res.cookie("token",token)

    res.status(201).json({
        message: "user register successfuly ",
        user:{
            username:user.username,
            email:user.email,
            password:user.password
        }
    })



}

 export async function Logincontroller(req,res) {
    const {username,email,password}=req.body

    const user = await UserModel.findOne({
        $or:[{username},{email}]
    })

    if(!user){
        return res.status(401).json({
            message:"user not register"
        })
    }

    const match = await bcryptjs.compare(password,user.password)

    const token = jwt.sign(
        {id:user._id,
         username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
    )

    res.cookie('token',token)

    res.status(200).json({
        message:"login successfully",
        user:{
            username:user.username,
            email:user.email
        }
    })
}

 export async function GetController(req,res) {
    const user = await UserModel.findById(req.user.id)

    res.status(200).json({
        message:"user data fatch successfully ",
        user:{
            username:user.username,
            email:user.email,
            password:user.password
        }
    })
}
export async function Logout(req,res) {
    const token = req.cookies.token
    res.clearCookie('token')
    await redis.set(token,Date.now().toString())

    res.status(201).json({
        message:"user logout successfuly",
    })
}
