const Admin =
  require("../models/Admin");

const bcrypt =
  require("bcryptjs");

const jwt =
  require("jsonwebtoken");

exports.login =
  async (req, res) => {
    try {
      const {
        email,
        password,
      } = req.body;

      const admin =
        await Admin.findOne({
          email,
        });

      if (!admin) {
        return res
          .status(400)
          .json({
            message:
              "Admin not found",
          });
      }

      const match =
        await bcrypt.compare(
          password,
          admin.password
        );

      if (!match) {
        return res
          .status(400)
          .json({
            message:
              "Wrong password",
          });
      }

      const token =
        jwt.sign(
          {
            id: admin._id,
          },
          process.env.JWT_SECRET,
          {
            expiresIn:
              "7d",
          }
        );

      res.json({
        success: true,
        token,
      });
    } catch (error) {
      console.log(error);

      res
        .status(500)
        .json({
          message:
            "Server Error",
        });
    }
  };