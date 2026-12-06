import "dotenv/config"
import jwt from "jsonwebtoken"
// 2. Auth Middleware (the "bouncer")
 export const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.admin) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    req.admin = decoded;
    next(); // Everything checks out — proceed to the route handler
  } catch (err) {
    return res.status(401).json({ message: "Hey, You can't add product here. try hard!",jwt:process.env.JWT_SECRET });
    
  }
};