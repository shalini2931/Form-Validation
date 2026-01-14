const express = require("express");
const router = express.Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // CONDITIONS
  if (!email || !email.includes("@")) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  if (!password || password.length !== 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be exactly 6 characters",
    });
  }

  // IF CONDITIONS PASSED
  return res.json({
    success: true,
    message: "Login successful",
  });
});

module.exports = router;