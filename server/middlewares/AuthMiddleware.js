import "dotenv/config";
import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1]?.trim();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.admin) {
      return res.status(403).json({ message: "Not authorized" });
    }
    req.admin = decoded;
    next();
  } catch (err) {
    console.error("JWT verify failed:", err.name, err.message);
    return res.status(401).json({
      message: "Hey, You can't add product here. try hard!",
      error: err.message,
    });
  }
};


















// import "dotenv/config"
// import jwt from "jsonwebtoken"

//  export const verifyAdmin = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ message: 'No token provided' });
//   }

//   const token = authHeader.split(' ')[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     if (!decoded.admin) {
//       return res.status(403).json({ message: 'Not authorized' });
//     }
//     req.admin = decoded;
//     next(); 
//   } catch (err) {
//     return res.status(401).json({ message: "Hey, You can't add product here. try hard!"});
    
//   }
// };