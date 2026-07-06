const Order = require("../models/Order");
const Cart = require("../models/Cart");

exports.checkout = async (req, res) => {
  try {
    const { fullName, email, phone, city, address, note } = req.body;

    // User Cart
    const cartItems = await Cart.find({
      user: req.user._id,
    }).populate("product");

    if (!cartItems.length) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    let subtotal = 0;

    const orderItems = cartItems.map((item) => {
      const price =
        item.product.basePrice ||
        item.product.price ||
        item.product.sellingPrice ||
        0;

      subtotal += price * item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
        price,
      };
    });

    const order = await Order.create({
      user: req.user._id,

      items: orderItems,

      billing: {
        fullName,
        email,
        phone,
        city,
        address,
        note,
      },

      subtotal,
      discount: 0,
      total: subtotal,
    });

    // Clear Cart
    await Cart.deleteMany({
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email mobile")
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.json({
      success: true,
      message: "Order status updated",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
