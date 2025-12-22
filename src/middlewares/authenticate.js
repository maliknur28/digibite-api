import jwt from "jsonwebtoken";
import "dotenv/config";

const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Token diperlukan untuk mengakses fitur ini",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // User info (id & role) tersedia
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Token yang digunakan salah",
    });
  }
};

export default authenticate;
