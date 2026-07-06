const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },

    colors: [
      {
        type: String,
      },
    ],

    sizes: [
      {
        type: String,
      },
    ],

    shortDescription: {
      type: String,
      default: "",
    },

    sameAs: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },

    description: {
      type: String,
      default: "",
    },

    specifications: {
      type: String,
      default: "",
    },

    productGallery: [
      {
        type: String,
      },
    ],

    mainImage: {
      type: String,
      default: "",
    },

    image2: {
      type: String,
      default: "",
    },

    image3: {
      type: String,
      default: "",
    },

    image4: {
      type: String,
      default: "",
    },

    image5: {
      type: String,
      default: "",
    },

    image6: {
      type: String,
      default: "",
    },

    metaTitle: {
      type: String,
      default: "",
    },

    metaDescription: {
      type: String,
      default: "",
    },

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

module.exports = mongoose.model("Product", productSchema);
