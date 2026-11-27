const user = require('../models/user');
exports.insertUser=async (req, res) => {
   try{
        const data=req.body;
        console.log("Insert User Data",data);
        const userData= new user(data);
        const result= await userData.save();
        res.status(200).json({
            message:"User Inserted Successfully",
            data:result
        })
   }
   catch(err){ 
        console.log("Insert User Not Working",err.message);
   }
};
exports.deleteUser=async (req, res) => {
   try{
        const id=objectId(req.params.id);
        const result= await userData.deleteOne({_id:id});
        res.status(200).json({
            message:"User deleted Successfully",
            data:result
        })
   }
   catch(err){ 
        console.log("Insert User Not Working",err.message);
   }
};
