const authService = require("../service/authService");

exports.register = async (req, res) => {

    try {

        const user = await authService.registerUser(req.body);

        res.json({
            message: "User registered",
            user
        });

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const token = await authService.loginUser(email, password);

        res.json({
            message: "Login success",
            token
        });

    } catch (error) {

        res.status(400).json({ message: error.message });

    }
};