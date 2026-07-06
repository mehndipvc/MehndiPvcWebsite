const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadOffer");

const {
  createOffer,
  getOffers,
  getSingleOffer,
  updateOffer,
  deleteOffer,
  getAllCategories,
  getHeroOffers,
} = require("../controllers/offerController");

// Create Offer
router.post("/create", upload.single("banner"), createOffer);

// Get All Offers
router.get("/", getOffers);

// Get Categories
router.get("/all-categories", getAllCategories);

router.get("/hero", getHeroOffers);

// Get Single Offer
router.get("/:id", getSingleOffer);

// Update Offer
router.put("/:id", upload.single("banner"), updateOffer);

// Delete Offer
router.delete("/:id", deleteOffer);

module.exports = router;