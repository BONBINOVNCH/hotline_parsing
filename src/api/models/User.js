const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  telegramId: { type: Number, unique: true, sparse: true },
  username: { type: String, required: true, unique: true },
  email: { type: String },
  password: { type: String, required: true },

  savedProducts: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
  ],
});

module.exports = mongoose.model("User", userSchema);
