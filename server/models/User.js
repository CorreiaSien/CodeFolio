const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,

  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  bio: String,
  github: String,
  linkedin: String,
  resume: String,

  skills: {
    frontend: [String],
    backend: [String],
    devops: [String]
  },

  projects: [{
    title: String,
    description: String,
    technologies: [String],
    githubLink: String,
    liveLink: String
  }],

  templateId: {
    type: String,
    default: "minimalist"
  },

  isPro: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);