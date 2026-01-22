import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  try {
    console.log(" Auth middleware triggered");

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Token not found",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    console.log(" user token in middleware:", decoded.email);

    next();
  } catch (error) {
    console.error(" Auth error:", error.message);
    res.status(401).json({ message: "Unauthorized", error: error.message });
  }
};

export default authMiddleware;
