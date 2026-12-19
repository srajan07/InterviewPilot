const jwt = require("jsonwebtoken");
const secret = process.env.ACCESS_TOKEN_SECRET || "development-access-secret";
function authMiddleware(req,res,next){
    const auth=req.headers.authorization;
    if(!auth) return res.status(401).json("No token provided");
     const token=auth.split(" ")[1];
    
   try {
    const decoded=  jwt.verify(token,secret);
     req.user=decoded;
         next();
   }
 catch (error) {
     return res.status(401).json({
            message:"Invalid or expired token"
        })
   }

}
module.exports=authMiddleware;