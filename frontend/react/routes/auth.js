const express = require("express");
const { body } = require("express-validator");
const { handleValidationErrors } = require("../middleware/validate");
const { register, login } = require("../controllers/userController");

const router = express.Router();

//Inscription
router.post(
    "/register",
    [
        body("email").isEmail().normalizeEmail(),
        body("password").isLength({ min: 6 }),
    ],
    handleValidationErrors,
    register
);

//connexion
router.post(
    "login",
    [
        body("email").isEmail().normalizeEmail(),
        body("password").exists(),
    ],
    handleValidationErrors,
    login
);

module.exports = router;