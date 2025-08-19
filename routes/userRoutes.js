const express = require("express");

const router = express.Router();

const {signupUser, loginUser} = require("../controllers/userController");

// login user
router.post ("/login", loginUser)



// signup user
router.post ("/register", signupUser)

module.exports =router;