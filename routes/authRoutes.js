import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

// --- 1. SIGNUP ROUTE ---
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check karo ke user pehle thi che ke nahi
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Password Hash karo
    const hashedPassword = await bcrypt.hash(password, 10);

    // Navu User save karo
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: "User Registered Successfully ✅" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- 2. LOGIN ROUTE ---
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // User find karo
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Password match karo
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) return res.status(400).json({ message: "Invalid Credentials" });

    // Token banavo (Secret key tamari .env ma hovi joie)
    const token = jwt.sign({ id: user._id }, "your_secret_key", { expiresIn: "1h" });

    res.status(200).json({ result: user, token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;