const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  const headerToken = req.headers.authorization?.split(" ")[1];
  const cookieToken = req.headers.cookie
    ?.split(";")
    .map((value) => value.trim())
    .find((value) => value.startsWith("token="))
    ?.split("=")[1];
  const token = headerToken || cookieToken;

  if (!token) return res.status(401).json({ success: false, message: "Authentication required" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, message: "Invalid or expired session" });
  }
};

const allowRoles = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return res.status(403).json({ success: false, message: "You do not have permission for this action" });
  }
  next();
};

module.exports = auth;
module.exports.allowRoles = allowRoles;
