const {Router} = require("express");
const UserRouter = Route
userRouter.post("/signup", function(req, res){
res.json({
    message: "signup endpoint"
});
});
userRouter.post("/login", function(req, res){
res.json({
    message: "signup endpoint"
});
});

userRouter.get("/purchases", function(req, res){
res.json({
    message: "signup endpoint"
});
});
module.exports = {
    UserRouter: UserRouter
}