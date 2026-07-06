const Offer = require("../models/Offer");
const Category = require("../models/Category");
const slugify = require("slugify");
const fs = require("fs");
const path = require("path");

exports.createOffer = async (req, res) => {
  try {
    const {
      title,
      offerType,
      offerValue,
      offerScope,
      productIds,
      categoryIds,
      description,
      startDate,
      endDate,
      status,
    } = req.body;

    // Validation

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Offer title is required",
      });
    }

    if (!offerType) {
      return res.status(400).json({
        success: false,
        message: "Offer type is required",
      });
    }

    if (!offerValue) {
      return res.status(400).json({
        success: false,
        message: "Offer value is required",
      });
    }

    if (!offerScope) {
      return res.status(400).json({
        success: false,
        message: "Offer scope is required",
      });
    }

    if (!startDate) {
      return res.status(400).json({
        success: false,
        message: "Start date is required",
      });
    }

    if (!endDate) {
      return res.status(400).json({
        success: false,
        message: "End date is required",
      });
    }

    // Product Validation

    if (offerScope === "product") {
      if (!productIds) {
        return res.status(400).json({
          success: false,
          message: "Please select at least one product",
        });
      }

      const products = JSON.parse(productIds);

      if (!Array.isArray(products) || products.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please select at least one product",
        });
      }
    }

    // Category Validation

    if (offerScope === "category") {
      if (!categoryIds) {
        return res.status(400).json({
          success: false,
          message: "Please select at least one category",
        });
      }

      const categories = JSON.parse(categoryIds);

      if (!Array.isArray(categories) || categories.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Please select at least one category",
        });
      }
    }

    // Generate Slug

    let slug = slugify(title, {
      lower: true,
      strict: true,
    });

    const exists = await Offer.findOne({ slug });

    if (exists) {
      slug += "-" + Math.floor(Math.random() * 9999);
    }

    // Upload Banner

    let banner = "";

    if (req.file) {
      banner = req.file.filename;
    }

    // Create Offer

    const offer = await Offer.create({
      title,
      slug,
      offerType,
      offerValue,
      offerScope,

      productIds:
        offerScope === "product" ? JSON.parse(productIds || "[]") : [],

      categoryIds:
        offerScope === "category" ? JSON.parse(categoryIds || "[]") : [],

      description,
      banner,
      startDate,
      endDate,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Offer Created Successfully",
      offer,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getOffers = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const status = req.query.status || "";

    let filter = {};

    // Search
    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    // Status Filter
    if (status !== "") {
      filter.status = status === "true";
    }

    const total = await Offer.countDocuments(filter);

    const offers = await Offer.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      offers,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSingleOffer = async (req, res) => {
  try {
    const { id } = req.params;

    const offer = await Offer.findById(id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found",
      });
    }

    return res.status(200).json({
      success: true,
      offer,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateOffer = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      offerType,
      offerValue,
      offerScope,
      productIds,
      categoryIds,
      description,
      startDate,
      endDate,
      status,
    } = req.body;

    const offer = await Offer.findById(id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found",
      });
    }

    // Validation

    if (!title)
      return res.status(400).json({
        success: false,
        message: "Offer title is required",
      });

    if (!offerType)
      return res.status(400).json({
        success: false,
        message: "Offer type is required",
      });

    if (!offerValue)
      return res.status(400).json({
        success: false,
        message: "Offer value is required",
      });

    if (!offerScope)
      return res.status(400).json({
        success: false,
        message: "Offer scope is required",
      });

    if (!startDate)
      return res.status(400).json({
        success: false,
        message: "Start date is required",
      });

    if (!endDate)
      return res.status(400).json({
        success: false,
        message: "End date is required",
      });

    // Safe Parse

    let products = [];
    let categories = [];

    if (productIds) {
      products =
        typeof productIds === "string" ? JSON.parse(productIds) : productIds;
    }

    if (categoryIds) {
      categories =
        typeof categoryIds === "string" ? JSON.parse(categoryIds) : categoryIds;
    }

    // Product Validation

    if (offerScope === "product" && products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one product",
      });
    }

    // Category Validation

    if (offerScope === "category" && categories.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one category",
      });
    }

    // Slug

    let slug = slugify(title, {
      lower: true,
      strict: true,
    });

    const slugExists = await Offer.findOne({
      slug,
      _id: { $ne: id },
    });

    if (slugExists) {
      slug += "-" + Date.now();
    }

    // Banner

    let banner = offer.banner;

    if (req.file) {
      if (offer.banner) {
        const oldPath = path.join(__dirname, "../uploads/offers", offer.banner);

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      banner = req.file.filename;
    }

    // Update

    offer.title = title;
    offer.slug = slug;
    offer.offerType = offerType;
    offer.offerValue = offerValue;
    offer.offerScope = offerScope;

    offer.productIds = offerScope === "product" ? products : [];

    offer.categoryIds = offerScope === "category" ? categories : [];

    offer.description = description;
    offer.banner = banner;
    offer.startDate = startDate;
    offer.endDate = endDate;
    offer.status = status === true || status === "true";

    await offer.save();

    return res.status(200).json({
      success: true,
      message: "Offer Updated Successfully",
      offer,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({})
      .select("_id category_name")
      .sort({ category_name: 1 });

    return res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteOffer = async (req, res) => {
  try {
    const { id } = req.params;

    const offer = await Offer.findById(id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: "Offer not found",
      });
    }

    // Delete Banner
    if (offer.banner) {
      const imagePath = path.join(__dirname, "../uploads/offers", offer.banner);

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Offer.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Offer deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getHeroOffers = async (req, res) => {
  try {
    const offers = await Offer.find({
      status: true,
    })
      .sort({ createdAt: -1 })
      .limit(2);

    return res.json({
      success: true,
      offers,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
