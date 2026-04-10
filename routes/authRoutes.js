const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

router.get("/protected", auth, (req, res) => {
    res.json("You are authorized");
});


// REGISTER
router.post("/register", async (req, res) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json("User exists");

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            email,
            password: hashedPassword
        });

        await user.save();

        res.json("User registered");

    } catch (err) {
        res.status(500).json(err);
    }

});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log("LOGIN SEARCH:", email);


        const user = await User.findOne({ email });
        if (!user) return res.status(400).json("User not found");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json("Wrong password");

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token });
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
