const mongoose = require("mongoose");

const favouriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    propertyId: {
      type: String,
      required: true,
    },
    title: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: String, required: true },
    beds: { type: Number, required: true },
    baths: { type: Number, required: true },
    sqft: { type: Number, required: true },
    imageUrl: { type: String, required: true },
    tag: { type: String, default: null }, 
  },
  { timestamps: true }
);

favouriteSchema.index({ user: 1, propertyId: 1 }, { unique: true });

module.exports = mongoose.model("Favourite", favouriteSchema);
