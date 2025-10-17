import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    products : [{
      type: mongoose.ObjectId,
      ref: "Products"  
    }],
    payment:{},
    buyer:{
        type: mongoose.ObjectId,
        ref: "userss"
    },
    status:{
      type: String,
      default: "Not processed",
      enum: ["Not processed", "Processing", "Shipped", "Delivered", "Cancelled"]     
    }
},{timestamps: true})

export default mongoose.model("Order", OrderSchema)