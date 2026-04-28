const express = require("express");
const router = express.Router();

// Pages
router.get("/login", (req, res) => {
  res.render("pages/login");
});

router.get("/register", (req, res) => {
  res.render("pages/register");
});

router.get("/dashboard", (req, res) => {
  res.render("pages/dashboard");
});

module.exports = router;