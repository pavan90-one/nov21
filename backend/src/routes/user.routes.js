const express = require("express");
const Routes = express.Router();
const { fetchAll,AddUser } = require("../controller/user.controller")
Routes.get("/fetchAll",fetchAll)
Routes.get("/getUser/:id",async(req,resp,next)=>{
   return resp.json({ id: 2, name: "Pawanreddy" });
})

Routes.post("/add",AddUser)
module.exports = Routes