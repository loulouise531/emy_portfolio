import mongoose from "mongoose";
import crypto from "crypto";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: "Name is required"
  },
  email: {
    type: String,
    trim: true,
    unique: true,
    match: [/.+\@.+\..+/, "Please enter a valid email address"],
    required: "Email is required"
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  created: {
    type: Date,
    default: Date.now
  },
  updated: {
    type: Date,
    default: Date.now
  },
  hashed_password: {
    type: String,
    required: "Password is required"
  },
  salt: String
});

userSchema.virtual("password")
  .set(function(password) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function() {
    return this._password;
  });

userSchema.path("hashed_password").validate(function() {
  if (this._password && this._password.length < 6) {
    this.invalidate(
      "password",
      "Password must be at least 6 characters."
    );
  }

  if (this.isNew && !this._password) {
    this.invalidate("password", "Password is required");
  }
});

userSchema.methods = {
  authenticate: function(plainText) {
    return this.encryptPassword(plainText) === this.hashed_password;
  },

  encryptPassword: function(password) {
    if (!password) return "";

    try {
      return crypto
        .createHmac("sha1", this.salt)
        .update(password)
        .digest("hex");
    } catch (err) {
      return "";
    }
  },

  makeSalt: function() {
    return Math.round(Date.now() * Math.random()) + "";
  }
};

export default mongoose.model("User", userSchema);