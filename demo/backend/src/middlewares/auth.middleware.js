import jwt, { decode } from 'jsonwebtoken'

async function Auth(req,res,next) {
    const token = req.cookies.token

   if(!token){
        return res.status(401).json({
            message:"token not provided"
        })
    }

    try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)

    req.user=decoded
    next()

    }catch (err){
        return res.status(401).json({
            message:"invalide token"
        })
    }

}

export default Auth