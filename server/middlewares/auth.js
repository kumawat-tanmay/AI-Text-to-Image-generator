import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.token;

    if (!authHeader) {
      return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    if (!decoded.id) {
      return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    
    req.user = { id: decoded.id };

    next();
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export default userAuth;
