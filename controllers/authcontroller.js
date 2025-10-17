import userModel from "../models/userModel.js";
import { hashPassword, comparePassword } from "../helpers/authHelper.js";
import JWT from "jsonwebtoken";
import orderModel from "../models/orderModel.js";

// http://localhost:4004/api/v1/auth/register
export const registerController = async(req,res)=>{
    try {
        const {name,email,password,phone,address,answer} = req.body

        if (!name) {
            return res.send({message:"Name is required"})
        }
        if (!email) {
            return res.send({message:"email is required"})
        }
        if (!password) {
            return res.send({message:"password is required"})
        }
        if (!phone) {
            return res.send({message:"phone is required"})
        }
        if (!address) {
            return res.send({message:"address is required"})
        }
        if (!answer) {
            return res.send({message:"answer is required"})
        }

        // existing user
        const existinguser = await userModel.findOne({email})
        if (existinguser) {
            return res.status(200).send({
                success:true,
                message:"User already exist please login"
            })
            
        }
   // register user
   const hashpassword = await hashPassword(password)
   //
   const user = await new userModel({name,email,password:hashpassword,phone,address,answer}).save()

   res.status(201).send({
    success:true,
    message:"User Register Successfully",
    user,
});


    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"ERROE IN REGISTER",
            error
        })
    }
};

//post login
// http://localhost:4004/api/v1/auth/login
export const loginController = async(req,res)=>{
    try {
        const {email,password} = req.body
        //validation
        if (!email || !password) {
            return res.status(404).send({
                success:false,
                message:"Invalid email or password"
            })
            
        
        } 
    //   check user 
        const user = await userModel.findOne({email})
        if (!user) {
            return res.status(404).send({
                success:false,
                message:"email is not registered"
            })
        }
        const match = await comparePassword(password,user.password);
        if (!match) {
            return res.status(404).send({
                success:false,
                message:"Invalid password"
            })
        }

        //token
        const token = await JWT.sign({
            _id:user._id},process.env.JWT_SECRET,{
                expiresIn:"1hr",
            });

        res.status(200).send({
            success:true,
            message:"login successfully",
            user:{
                _id:user._id,
                name:user.name,
                email:user.email,
                phone:user.phone,
                address:user.address,
                role:user.role
               
            },
            token

        })
    } catch (error) {
        res.status(500).send({
            success:false,
            message:"Error in login",
            error
        })
    }
}


//forget password
export const forgetPasswordController = async (req,res)=>{
    try {
        const {email,answer,newPassword} = req.body

        if (!email) {res.status(400).send({message:"Email is required"})}
        if (!answer) {res.status(400).send({message:"Email is required"})}
        if (!newPassword) {res.status(400).send({message:"Email is required"})}


        //check
        const user = await userModel.findOne({email,answer})
        if (!user) {
            return res.status(404).send({
                success:false,
                message:"wrong answer"
            })
        }
        const hashed = await hashPassword(newPassword);
        await userModel.findByIdAndUpdate(user._id,{password:hashed})
        res.status(200).send({
            success:true,
            message:"Password reset successfully"
        })  
        
    } catch (error) {
      console.log(error)
      res.status(500).send({
        success:false,
        message:"something went wrong",
        error
      })  
    }
}






//testcontroller

export const testcontroller = (req,res)=>{
    try {
        res.send("Protected route")
    } catch (error) {
        console.log(error);
        res.send({error})
    }
}

export const updateProfileController = async (req,res)=>{
    try {
        const {name, email, password, address, phone} = req.body
        const user = await userModel.findById(req.user._id)
        if(password && password.length < 6){
            return res.json({error:"Password must be at least 6 characters long."})
        }
        const hashPassword = password ? await hashPassword(password) : undefined
        const updateUser = await userModel.findByIdAndUpdate(req.user._id, {
            name: name || user.name,
            email: email || user.email,
            password: hashPassword || user.password,
            address: address || user.address,
            phone: phone || user.phone
        }, {new:true})
        res.status(200).send({
            success:true,
            message:"Profile Updated Successfully",
            updateUser
        })
    } catch (error) {
        console.log(error)
        res.status(400).send({
            success:false,
            message:"Error in profile update",
            error
        })
        
    }
}

 //order
 export const getOrdersController = async (req, res) => {
    try {
        const orders = await orderModel.find({ buyer: req.user._id }).populate("products", "-photo").populate("buyer", "name");
        res.status(200).send({
            success: true,
            orders
        })
        
    } catch (error) {
        console.log(error)
        res.status(400).send({
            success: false,
            message: 'Error while getting orders',
            error
        })  

    }
 }

 export const getallOrdersController = async (req, res) => {
    try {
        const orders = await orderModel
        .find({ buyer: req.user._id })
        .populate("products", "-photo")
        .populate("buyer", "name")
        .sort({ createdAt: "-1" });
        res.status(200).send({
            success: true,
            orders
        })
        
    } catch (error) {
        console.log(error)
        res.status(400).send({
            success: false,
            message: 'Error while getting orders',
            error
        })  

    }
 }


 export const updateStatusController = async (req, res) => {
    try {
        const {  status } = req.body;
        const { orderId } = req.params;
        const newOrder = await orderModel.findByIdAndUpdate(
            orderId,
            { status },
            { new: true }
        );
        res.status(200).send({
            success: true,
            message: "Status Updated Successfully",
            newOrder
        })
        
    } catch (error) {
        console.log(error)
        res.status(400).send({
            success: false,
            message: 'Error in Updateing Status',
            error
        })}}