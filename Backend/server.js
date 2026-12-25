const app = require("./src/app")
const connectDB = require("./src/Config/db")

app.listen(3000, async ()=>{
    
    await console.log("server is running smoothly")
    connectDB()
})