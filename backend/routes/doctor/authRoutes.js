const express = require("express");
const router  = express.Router();

const {
  registerDoctor,
  loginDoctor,
} = require("../../controllers/doctor/authController");



router.post("/register", registerDoctor);



router.post("/login", loginDoctor);

module.exports = router;