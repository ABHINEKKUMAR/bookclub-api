const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/authMiddleware");
const router = express.Router();
router.use(auth, allowRoles("admin"));
router.get("/", async (req, res, next) => { try { const users=await User.find().sort({createdAt:-1});res.json({success:true,users}); } catch(error){next(error)} });
router.put("/:id", async (req,res,next)=>{try{const user=await User.findByIdAndUpdate(req.params.id,{role:req.body.role,status:req.body.status},{new:true,runValidators:true});res.json({success:true,user})}catch(error){next(error)}});
module.exports=router;
