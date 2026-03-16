const mongoose = require('mongoose')

async function ConnectDatabase() {
    await mongoose.connect(process.env.MONGO_URI)
        .then(()=>{
            console.log("database is connect successfully ....");
            
        })
    
}

ConnectDatabase()

module.exports=ConnectDatabase