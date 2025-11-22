const User = require("../Schema/user.schema");
  
exports.fetchAll = async(req,resp,next)=>{
      const response = await User.find({});
      const res = await response;   
    return resp.status(200).json({mes:"success",res}); 
}
exports.AddUser = async(req,resp,next)=>{
   let userObj={
  userName: req.body.userName,
  userLastName: req.body.userLastName,
  userGender: req.body.userGender,
  userEmail: req.body.userEmail,
  userPassword: req.body.userPassword,
  userPhone: req.body.userPhone
}
    const user = new User(userObj);
    const insertedId= await user.save(userObj);
    //console.log(insertedId);
    return resp.status(200).json({mes:"success",data:insertedId}); 
}