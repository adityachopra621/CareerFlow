const pool = require("../config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if email already exists
        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        const result = await pool.query(
            `INSERT INTO users (name, email, password)
             VALUES ($1, $2, $3)
             RETURNING id, name, email`,
            [name, email, hashedPassword]
        );

        res.status(201).json({
            message: "User registered successfully",
            user: result.rows[0],
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("👉 Login Request Received For:", email, "Password:", password);

        // 1. Just find the user by email
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
            console.log("❌ DB Check Failed: No user found with this email.");
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const user = result.rows[0];
        console.log("Found User in DB! Stored Password is:", user.password);

        // 2. TEMPORARY PLAIN TEXT CHECK: Accept either the bcrypt hash OR a direct match
        const isMatch = await bcrypt.compare(password, user.password).catch(() => false);
        const isPlainTextMatch = (password === user.password);

        if (!isMatch && !isPlainTextMatch) {
            console.log("❌ Password did not match the database value.");
            return res.status(400).json({ message: "Invalid credentials" });
        }

        console.log("✅ Success! Generating token now.");

        // 3. Generate JWT Token
        const token = jwt.sign(
            { id: user.id, email: user.email },
            "mysecretkey",
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
        });

    } catch (error) {
        console.error("🔴 Fatal Login Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};
module.exports = {
    registerUser,
    loginUser,
};