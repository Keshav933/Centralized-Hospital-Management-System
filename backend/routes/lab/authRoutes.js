const express = require("express");
const router  = express.Router();

const {
  registerLab,
  loginLab,
  loginLabStaff,
} = require("../../controllers/lab/authcontroller");


router.post("/register", registerLab);


router.post("/login", loginLab);


router.post("/staff/login", loginLabStaff);

module.exports = router;