import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Product name is required"],
    trim: true 
  },
  price: { 
    type: Number, 
    required: [true, "Price is required"] 
  },
  category: { 
    type: String, 
    required: [true, "Category is required"],
    enum: ["Coffee", "Tea", "Snacks", "Dessert"] // Tamari cafe project ni categories mujab change kari shako
  },
  image: { 
    type: String, 
    required: [true, "Image URL is required"] 
  },
  description: {
    type: String,
    trim: true
  },
  inStock: {
    type: Boolean,
    default: true
  }
}, { timestamps: true }); // Aa field automatic 'createdAt' ane 'updatedAt' add kari deshe

export default mongoose.model("Product", productSchema);