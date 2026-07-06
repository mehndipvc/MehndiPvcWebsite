const User = require("../models/User");

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


exports.updateAddress = async (req, res) => {
  try {
    const { address, city, state, pincode } = req.body;

    const user = await User.findById(req.user._id);

    user.address = address;
    user.city = city;
    user.state = state;
    user.pincode = pincode;

    await user.save();

    res.json({
      success: true,
      message: "Address updated successfully",
      user,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};