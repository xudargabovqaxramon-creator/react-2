const express = require("express")
const cors = require("cors")
const usersRouter = require("./router/user.routes")
require("dotenv").config()

const todo_app = express()
todo_app.use(express.json())
todo_app.use(cors())
const PORT = process.env.PORT || 3000


// Router

todo_app.use(usersRouter)


todo_app.listen(PORT, () => {
    console.log("server is running at:" +PORT);
    
})