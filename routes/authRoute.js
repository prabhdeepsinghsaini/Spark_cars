import express from "express";
import { registerController,loginController,testcontroller ,forgetPasswordController, updateProfileController, getOrdersController, getallOrdersController, updateStatusController} from "../controllers/authcontroller.js";
import { isAdmin, requireSignIn } from "../midlewares/authmiddleware.js";


//router object
const router = express.Router();

//routing
router.post("/register", registerController);
router.post("/login", loginController);

//forget || reset password
router.post("/forget-password", forgetPasswordController);

router.get("/test",requireSignIn,isAdmin, testcontroller);

router.get("/user-auth",requireSignIn,(req,res)=>{
    res.status(200).send({ok:true});
});

router.get("/admin-auth",requireSignIn,isAdmin,(req,res)=>{
    res.status(200).send({ok:true});
});

//update profile
router.put('/profile',requireSignIn,updateProfileController)

//order
router.get('/orders',requireSignIn,getOrdersController)

router.get('/all-orders',requireSignIn,isAdmin ,getallOrdersController)

router.put('/order-status/:orderId',requireSignIn,isAdmin ,updateStatusController)







export default router;
