const jwt = require("jsonwebtoken");
const pool = require("./database");

//generate jwt tokken
const generateToken = (userId) => {
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "24h" });
};

//verify token
const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

modules.exports = { generateToken, verifyToken };

