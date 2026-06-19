// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

function checkAuth(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Grabs token after 'Bearer'

    if (!token) {
        return res.status(401).json({ message: "Access Denied: Missing Token" });
    }

    try {
        // Matches the exact same hardcoded key used in your login controller
        const verified = jwt.verify(token, "mysecretkey"); 
        
        req.user = verified; // CRITICAL: This sets up req.user so req.user.id stops throwing errors!
        next();
    } catch (error) {
        res.status(403).json({ message: "Invalid or Expired Token" });
    }
}

module.exports = checkAuth;