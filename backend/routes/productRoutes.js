const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadProduct");

const {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getLatestProducts,
  webGetProducts,
  getWebSingleProduct,
} = require("../controllers/productController");

// Create Product
router.post(
  "/create",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 },
    { name: "image6", maxCount: 1 },
    { name: "productGallery", maxCount: 20 },
  ]),
  createProduct
);

// =====================
// Website Routes
// =====================

// Latest Products
router.get("/latest", getLatestProducts);

// Product Listing
router.get("/webgetproduct", webGetProducts);

// Single Product Details (Website)
router.get("/getwebsingleProduct/:slug", getWebSingleProduct);

// =====================
// Admin Routes
// =====================

// Dropdown Products
router.get("/all", getAllProducts);

// Product List
router.get("/", getProducts);

// Single Product
router.get("/:id", getSingleProduct);

// Update Product
router.put(
  "/:id",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 },
    { name: "image6", maxCount: 1 },
    { name: "productGallery", maxCount: 20 },
  ]),
  updateProduct
);

// Delete Product
router.delete("/:id", deleteProduct);

// Alternative Update Route
router.put(
  "/update/:id",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 },
    { name: "image6", maxCount: 1 },
    { name: "productGallery", maxCount: 50 },
  ]),
  updateProduct
);

module.exports = router;