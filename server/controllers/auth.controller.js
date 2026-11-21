import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import User from "../models/user.js";
import config from "../config/config.js";

export const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user || !user.authenticate(password)) {
      return res.status(401).json({
        error: "Email and password don't match"
      });
    }

    const token = jwt.sign(
      {
          _id: user._id.toString(),
          role: user.role
      },
      config.jwtSecret,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Sign-in error:", error.message);

    return res.status(500).json({
      error: "Could not sign in"
    });
  }
};

export const signout = (req, res) => {
  res.clearCookie("t");

  return res.status(200).json({
    message: "Signed out successfully"
  });
};

export const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  requestProperty: "auth"
});

export const hasAuthorization = (req, res, next) => {
  const authorized =
    req.profile &&
    req.auth &&
    req.profile._id.toString() === req.auth._id;

  if (!authorized) {
    return res.status(403).json({
      error: "User is not authorized"
    });
  }

  next();
};

export const requireAdmin = (req, res, next) => {
    if (!req.auth || req.auth.role !== "admin") {
        return res.status(403).json({
            error: "Admin access required"
        });
    }

    next();
};