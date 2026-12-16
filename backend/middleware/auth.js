const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // Accept both "Bearer <token>" and a bare token (what the frontend sends).
  const header = req.header("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : header;

  if (!token) {
    return res.status(401).json({
      message: "Access Denied"
    });
  }

  try {
    const verified = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = verified;

    next();
  } catch (error) {
    res.status(400).json({
      message: "Invalid Token"
    });
  }
};