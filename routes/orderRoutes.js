import express from "express";
import Order from "../models/Order.js";

const router = express.Router();


// ✅ POST Order
router.post("/place", async (req, res) => {
  try {
    const { customer, items, totalAmount } = req.body;

    const newOrder = new Order({
      customer,
      items,
      totalAmount,
    });

    await newOrder.save();

    res.status(201).json({ message: "Order Saved Successfully ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ GET All Orders
router.get("/all", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// ✅ UPDATE Order Status  (🔥 NEW)
router.put("/update/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Error updating order status" });
  }
});

export default router;