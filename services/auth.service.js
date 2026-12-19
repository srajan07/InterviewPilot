const jwt=require("jsonwebtoken");
const Session=require("../models/Session");
const ms=require("ms");
const crypto = require("crypto");

const ACCESS_TOKEN_EXPIRE = process.env.ACCESS_TOKEN_EXPIRE || "15m";
const REFRESH_TOKEN_EXPIRE = process.env.REFRESH_TOKEN_EXPIRE || "7d";
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || "development-access-secret";
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET || "development-refresh-secret";

function generateAccessToken(user) {
  return jwt.sign({
     id: user._id,
    role:user.role,
   },ACCESS_TOKEN_SECRET,
   {
 expiresIn: ACCESS_TOKEN_EXPIRE
 }
     
)}

function generateRefreshToken(user){
    return jwt.sign({
        id:user._id,
    },REFRESH_TOKEN_SECRET,{
        expiresIn: REFRESH_TOKEN_EXPIRE
    })
}

async function createSession({ user, refreshToken, device, ipAddress }) {
    return Session.create({
        user: user._id,
        refreshToken: hashRefreshToken(refreshToken),
        device,
        ipAddress,
        expiresAt: new Date(
            Date.now() + ms(REFRESH_TOKEN_EXPIRE)
        ),
    });
}

function hashRefreshToken(refreshToken) {
      return crypto.createHash("sha256").update(refreshToken).digest("hex");
}
async function revokeAllSessions(userId) {
  return Session.deleteMany({ user: userId });
}
module.exports={
    generateAccessToken,
    generateRefreshToken,
    createSession,
    hashRefreshToken,
    revokeAllSessions,
}