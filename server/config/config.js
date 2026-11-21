import dotenv from "dotenv";

dotenv.config();

const config = {
  jwtSecret: process.env.JWT_SECRET
};

if (!config.jwtSecret) {
  throw new Error("JWT_SECRET is missing from your .env file");
}

export default config;