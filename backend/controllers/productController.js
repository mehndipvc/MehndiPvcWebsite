const Product = require("../models/Product");
const Offer = require("../models/Offer");

const slugify = require("slugify");

exports.createProduct = async (req, res) => {
  try {
    const {
      category,
      productName,
      basePrice,
      colors,
      sizes,
      slug,
      shortDescription,
      sameAs,
      description,
      specifications,
      metaTitle,
      metaDescription,
    } = req.body;

    // Validation
    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (!productName) {
      return res.status(400).json({
        success: false,
        message: "Product Name is required",
      });
    }

    if (!basePrice) {
      return res.status(400).json({
        success: false,
        message: "Base Price is required",
      });
    }

    // Generate Slug
    let productSlug = slug
      ? slugify(slug, { lower: true, strict: true })
      : slugify(productName, { lower: true, strict: true });

    // Check Duplicate Slug
    const slugExists = await Product.findOne({
      slug: productSlug,
    });

    if (slugExists) {
      productSlug = productSlug + "-" + Math.floor(Math.random() * 9999);
    }

    // Images
    const mainImage = req.files?.mainImage
      ? req.files.mainImage[0].filename
      : "";

    const image2 = req.files?.image2 ? req.files.image2[0].filename : "";

    const image3 = req.files?.image3 ? req.files.image3[0].filename : "";

    const image4 = req.files?.image4 ? req.files.image4[0].filename : "";

    const image5 = req.files?.image5 ? req.files.image5[0].filename : "";

    const image6 = req.files?.image6 ? req.files.image6[0].filename : "";

    // Gallery
    let gallery = [];

    if (req.files?.productGallery) {
      gallery = req.files.productGallery.map((item) => item.filename);
    }

    // Colors
    let colorArray = [];

    if (colors) {
      try {
        colorArray = Array.isArray(colors) ? colors : JSON.parse(colors);
      } catch {
        colorArray = [];
      }
    }

    // Sizes
    let sizeArray = [];

    if (sizes) {
      try {
        sizeArray = Array.isArray(sizes) ? sizes : JSON.parse(sizes);
      } catch {
        sizeArray = [];
      }
    }

    // Create Product
    const product = await Product.create({
      category,
      productName,
      basePrice,

      colors: colorArray,
      sizes: sizeArray,

      slug: productSlug,

      shortDescription,

      sameAs: sameAs || null,

      description,
      specifications,

      productGallery: gallery,

      mainImage,
      image2,
      image3,
      image4,
      image5,
      image6,

      metaTitle,
      metaDescription,
    });

    return res.status(201).json({
      success: true,
      message: "Product Created Successfully",
      product,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const category = req.query.category || "";
    const status = req.query.status || "";

    let filter = {};

    // Search
    if (search) {
      filter.productName = {
        $regex: search,
        $options: "i",
      };
    }

    // Category Filter
    if (category) {
      filter.category = category;
    }

    // Status Filter
    if (status !== "") {
      filter.status = status === "true";
    }

    const total = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .populate("category", "category_name")
      .populate("sameAs", "productName")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id)
      .populate("category", "category_name")
      .populate("sameAs", "productName");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const fs = require("fs");
const path = require("path");

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const {
      category,
      productName,
      basePrice,
      colors,
      sizes,
      slug,
      shortDescription,
      sameAs,
      description,
      specifications,
      metaTitle,
      metaDescription,
      deletedImages,
      deletedGallery,
    } = req.body;

    if (!category) {
      return res.status(400).json({
        success: false,
        message: "Category is required",
      });
    }

    if (!productName) {
      return res.status(400).json({
        success: false,
        message: "Product Name is required",
      });
    }

    if (!basePrice) {
      return res.status(400).json({
        success: false,
        message: "Base Price is required",
      });
    }

    let productSlug = slug
      ? slugify(slug, { lower: true, strict: true })
      : slugify(productName, { lower: true, strict: true });
    const slugExists = await Product.findOne({
      slug: productSlug,
      _id: { $ne: id },
    });

    if (slugExists) {
      productSlug = productSlug + "-" + Math.floor(Math.random() * 9999);
    }
    // Colors

    let colorArray = [];

    if (colors) {
      try {
        colorArray = Array.isArray(colors) ? colors : JSON.parse(colors);
      } catch {
        colorArray = [];
      }
    }

    // Sizes

    let sizeArray = [];

    if (sizes) {
      try {
        sizeArray = Array.isArray(sizes) ? sizes : JSON.parse(sizes);
      } catch {
        sizeArray = [];
      }
    }

    function deleteOld(fileName) {
      if (!fileName) return;

      const filePath = path.join(__dirname, "../uploads/products", fileName);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    let removedImages = [];

    if (deletedImages) {
      try {
        removedImages = JSON.parse(deletedImages);
      } catch {
        removedImages = [];
      }
    }

    removedImages.forEach((img) => {
      deleteOld(img);

      if (product.mainImage === img) product.mainImage = "";
      if (product.image2 === img) product.image2 = "";
      if (product.image3 === img) product.image3 = "";
      if (product.image4 === img) product.image4 = "";
      if (product.image5 === img) product.image5 = "";
      if (product.image6 === img) product.image6 = "";
    });

    let removedGallery = [];

    if (deletedGallery) {
      try {
        removedGallery = JSON.parse(deletedGallery);
      } catch {
        removedGallery = [];
      }
    }

    removedGallery.forEach((img) => {
      deleteOld(img);
    });

    product.productGallery = product.productGallery.filter(
      (img) => !removedGallery.includes(img),
    );

    // Main Image

    if (req.files?.mainImage && req.files.mainImage.length > 0) {
      deleteOld(product.mainImage);
      product.mainImage = req.files.mainImage[0].filename;
    }

    // Image 2

    if (req.files?.image2) {
      deleteOld(product.image2);
      product.image2 = req.files.image2[0].filename;
    }

    // Image 3

    if (req.files?.image3) {
      deleteOld(product.image3);
      product.image3 = req.files.image3[0].filename;
    }

    // Image 4

    if (req.files?.image4) {
      deleteOld(product.image4);
      product.image4 = req.files.image4[0].filename;
    }

    // Image 5

    if (req.files?.image5) {
      deleteOld(product.image5);
      product.image5 = req.files.image5[0].filename;
    }

    // Image 6

    if (req.files?.image6) {
      deleteOld(product.image6);
      product.image6 = req.files.image6[0].filename;
    }

    // Gallery

    if (req.files?.productGallery) {
      const newGallery = req.files.productGallery.map((item) => item.filename);

      product.productGallery = [...product.productGallery, ...newGallery];
    }

    product.category = category;
    product.productName = productName;
    product.basePrice = basePrice;
    product.colors = colorArray;
    product.sizes = sizeArray;
    product.slug = productSlug;
    product.shortDescription = shortDescription;
    product.sameAs = sameAs || null;
    product.description = description;
    product.specifications = specifications;
    product.metaTitle = metaTitle;
    product.metaDescription = metaDescription;

    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      product,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    function deleteOld(fileName) {
      if (!fileName) return;

      const filePath = path.join(__dirname, "../uploads/products", fileName);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    deleteOld(product.mainImage);
    deleteOld(product.image2);
    deleteOld(product.image3);
    deleteOld(product.image4);
    deleteOld(product.image5);
    deleteOld(product.image6);

    product.productGallery.forEach((img) => {
      deleteOld(img);
    });

    await Product.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Product Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({})
      .select("_id product_name")
      .sort({ product_name: 1 });

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getLatestProducts = async (req, res) => {
  try {
    const today = new Date();

    // Latest 12 Products
    const products = await Product.find({
      status: true,
    })
      .populate("category", "category_name")
      .sort({ createdAt: -1 })
      .limit(12);

    // Active Offers
    const offers = await Offer.find({
      status: true,
      startDate: { $lte: today },
      endDate: { $gte: today },
    });

    const finalProducts = products.map((product) => {
      let offerPrice = product.basePrice;
      let discount = 0;
      let appliedOffer = null;

      for (const offer of offers) {
        let matched = false;

        // Product Offer
        if (
          offer.offerScope === "product" &&
          offer.productIds.some(
            (id) => id.toString() === product._id.toString(),
          )
        ) {
          matched = true;
        }

        // Category Offer
        if (
          offer.offerScope === "category" &&
          offer.categoryIds.some(
            (id) => id.toString() === product.category._id.toString(),
          )
        ) {
          matched = true;
        }

        if (matched) {
          appliedOffer = offer;

          if (offer.offerType === "percentage") {
            discount = offer.offerValue;

            offerPrice = Math.round(
              product.basePrice - (product.basePrice * offer.offerValue) / 100,
            );
          } else {
            offerPrice = Math.max(0, product.basePrice - offer.offerValue);

            discount = Math.round(
              ((product.basePrice - offerPrice) * 100) / product.basePrice,
            );
          }

          break;
        }
      }

      return {
        ...product.toObject(),

        offerPrice,

        discount,

        offer: appliedOffer,
      };
    });

    return res.status(200).json({
      success: true,
      products: finalProducts,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.webGetProducts = async (req, res) => {
  try {
    let {
      page = 1,
      limit = 12,
      category,
      minPrice,
      maxPrice,
      search,
      sort,
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const filter = {
      status: true,
    };

    // Category Filter
    if (category && category !== "all") {
      filter.category = category;
    }

    // Search
    if (search) {
      filter.productName = {
        $regex: search,
        $options: "i",
      };
    }

    // Fetch All Products (No Price Filter Here)
    const products = await Product.find(filter).populate(
      "category",
      "_id category_name",
    );

    const today = new Date();

    const formattedProducts = [];

    for (const product of products) {
      let appliedOffer = null;

      // Product Offer
      appliedOffer = await Offer.findOne({
        offerScope: "product",
        productIds: product._id,
        status: true,
        startDate: { $lte: today },
        endDate: { $gte: today },
      });

      // Category Offer
      if (!appliedOffer) {
        appliedOffer = await Offer.findOne({
          offerScope: "category",
          categoryIds: product.category?._id,
          status: true,
          startDate: { $lte: today },
          endDate: { $gte: today },
        });
      }

      let offerPrice = product.basePrice;
      let discount = 0;

      if (appliedOffer) {
        if (appliedOffer.offerType === "percentage") {
          offerPrice =
            product.basePrice -
            (product.basePrice * appliedOffer.offerValue) / 100;
        } else {
          offerPrice = product.basePrice - appliedOffer.offerValue;
        }

        offerPrice = Math.max(0, Math.round(offerPrice));

        discount = Math.round(
          ((product.basePrice - offerPrice) / product.basePrice) * 100,
        );
      }

      formattedProducts.push({
        ...product.toObject(),
        offerPrice,
        discount,
        offer: appliedOffer,
      });
    }

    // Price Filter (Offer Price)
    let finalProducts = formattedProducts.filter((item) => {
      if (minPrice && item.offerPrice < Number(minPrice)) {
        return false;
      }

      if (maxPrice && item.offerPrice > Number(maxPrice)) {
        return false;
      }

      return true;
    });

    // Sort
    switch (sort) {
      case "oldest":
        finalProducts.sort(
          (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        );
        break;

      case "price-low":
        finalProducts.sort((a, b) => a.offerPrice - b.offerPrice);
        break;

      case "price-high":
        finalProducts.sort((a, b) => b.offerPrice - a.offerPrice);
        break;

      case "name":
        finalProducts.sort((a, b) =>
          a.productName.localeCompare(b.productName),
        );
        break;

      default:
        finalProducts.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
    }

    // Price Range (Offer Price)
    const allOfferPrices = formattedProducts.map((p) => p.offerPrice);

    const dbMinPrice =
      allOfferPrices.length > 0 ? Math.min(...allOfferPrices) : 0;

    const dbMaxPrice =
      allOfferPrices.length > 0 ? Math.max(...allOfferPrices) : 0;

    // Pagination
    const totalProducts = finalProducts.length;

    const paginatedProducts = finalProducts.slice(
      (page - 1) * limit,
      page * limit,
    );

    return res.status(200).json({
      success: true,

      products: paginatedProducts,

      totalProducts,

      currentPage: page,

      totalPages: Math.ceil(totalProducts / limit),

      minPrice: dbMinPrice,

      maxPrice: dbMaxPrice,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getWebSingleProduct = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await Product.findOne({ slug }).populate(
      "category",
      "category_name",
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const today = new Date();

    let appliedOffer = await Offer.findOne({
      offerScope: "product",
      productIds: product._id,
      status: true,
      startDate: { $lte: today },
      endDate: { $gte: today },
    });

    if (!appliedOffer) {
      appliedOffer = await Offer.findOne({
        offerScope: "category",
        categoryIds: product.category._id,
        status: true,
        startDate: { $lte: today },
        endDate: { $gte: today },
      });
    }

    let offerPrice = product.basePrice;
    let discount = 0;

    if (appliedOffer) {
      if (appliedOffer.offerType === "percentage") {
        offerPrice =
          product.basePrice -
          (product.basePrice * appliedOffer.offerValue) / 100;
      } else {
        offerPrice = product.basePrice - appliedOffer.offerValue;
      }

      offerPrice = Math.max(0, Math.round(offerPrice));

      discount = Math.round(
        ((product.basePrice - offerPrice) / product.basePrice) * 100,
      );
    }

    return res.status(200).json({
      success: true,
      product: {
        ...product.toObject(),
        offerPrice,
        discount,
        offer: appliedOffer,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
