const {Router} = require("express")
const { get_all_user, get_one_user, add_user, update_user, delete_user } = require("../controller/users.controller")


const usersRouter = Router()


usersRouter.get("/get_all_users",get_all_user )
usersRouter.get("/get_one_users/:id",get_one_user )
usersRouter.post("/add_users",add_user )
usersRouter.put("/update_users/:id",update_user )
usersRouter.delete("/delete_users/:id",delete_user )


module.exports = usersRouter