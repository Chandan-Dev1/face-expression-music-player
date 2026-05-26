import mongoose from "mongoose";


const UserSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"username is require "]
    },
    email:{
        type:String,
        required:[true,"email is required "]
    },
    password:{
        type:String
    }
})

const UserModel = mongoose.model("user",UserSchema)

export default UserModel