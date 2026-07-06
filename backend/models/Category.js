const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    category_name: {
      type: String,
      required: true,
      trim: true,
    },

    category_icon: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },

    placement: [
      {
        type: String,
      },
    ],

    status: {
      type: Boolean,
      default: true,
    },
    offer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Offer",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Category", categorySchema);
