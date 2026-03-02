import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: String,
      mobile: String,
      address: String,
    },
    items: [
      {
        id: Number,
        name: String,
        price: Number,
        qty: Number,
      },
    ],
    totalAmount: Number,
    status:{
      type: String,
      enum: ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"],
      default:"Confirmed"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);