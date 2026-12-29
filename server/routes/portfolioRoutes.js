const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

// SAVE OR UPDATE PORTFOLIO
router.put("/save", authMiddleware, async (req, res) => {
  try {
    const {
      name,
      bio,
      github,
      linkedin,
      resume,
      skills,
      projects,
      templateId
    } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        $set: {
          name,
          bio,
          github,
          linkedin,
          resume,
          skills,
          projects,
          templateId
        }
      },
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Portfolio saved successfully!",
      user: updatedUser
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.get("/:username", async (req, res) => {
  try {
    const user = await User.findOne({
      username: req.params.username
    }).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "Portfolio not found"
      });
    }

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


module.exports = router;
