const Category = require("../models/Category");

// Create

exports.createCategory = async (req, res) => {
  try {
    const category = new Category({
      category_name: req.body.category_name,
      category_icon: req.body.category_icon,
      placement: JSON.parse(req.body.placement),
      status: req.body.status,

      image: req.file ? req.file.filename : "",
    });

    await category.save();

    res.status(201).json({
      success: true,
      message: "Category Created",
      category,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Get All

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({
      createdAt: -1,
    });

    res.json(categories);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Get Single

exports.getCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    res.json(category);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Update

exports.updateCategory = async (req, res) => {
  try {
    const data = {
      category_name: req.body.category_name,
      category_icon: req.body.category_icon,
      placement: JSON.parse(req.body.placement),
      status: req.body.status,
    };

    if (req.file) {
      data.image = req.file.filename;
    }

    const category = await Category.findByIdAndUpdate(req.params.id, data, {
      new: true,
    });

    res.json({
      success: true,
      message: "Category Updated",
      category,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// Delete

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Category Deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getCategoriesByPlacement = async (req, res) => {
  try {
    const { placement } = req.params;

    const categories = await Category.find({
      placement: placement,
      status: true,
    }).sort({ _id: 1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
