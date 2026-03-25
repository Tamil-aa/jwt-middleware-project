const jwt = require('jsonwebtoken');
const User = require('../models/userModel');


exports.login = async (req, res) => {
    const { username } = req.body;

    let user = await User.findOne({ username });

    if (!user) {
      user = await User.create({ username });
    }

    const token = jwt.sign(
        { id: user._id, username: user.username },
        "secretkey",
        { expiresIn: "1h" }
    );

    res.json({ token });
};


exports.profile = (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized - user not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Protected Data Access Granted",
            user: req.user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Something went wrong",
            error: error.message
        });
    }
};