import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import ConnectDb from "./src/config/database.js";
ConnectDb()

app.listen(3000, () => {
    console.log("server is running")
})