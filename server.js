const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from "frontend" folder
app.use(express.static(path.join(__dirname, "frontend")));

// MongoDB connection
const MONGO_URI = "momongodb+srv://arichandran178_db_user:<db_ari63825>@cluster0.3ypgy4x.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0ngodb+srv://arichandran178_db_user:ari63825@cluster0.3ypgy4x.mongodb.net/mydb?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

// Schema
const UserSchema = new mongoose.Schema({
  name: String,
  gender: String,
  aadhar: String,
  age: Number,
  phone: String,
  email: String,
  state: String,
  district: String,
}, { timestamps: true });

const User = mongoose.model("User", UserSchema);

// API Routes
app.post("/api/register", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.json({ success: true, message: "User registered successfully" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
});

// Routes to serve multiple HTML pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

app.get("/registration", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "registration.html"));
});

app.get("/main", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "main.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 TalentHunt running at http://localhost:${PORT}`);
});
