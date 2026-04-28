const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());
const userFolder = path.join(__dirname, "public/uploads");
if (!fs.existsSync(userFolder)) {
  fs.mkdirSync(userFolder, { recursive: true });
}
const userFile = path.join(userFolder, "users.json");
if (!fs.existsSync(userFile)) {
  fs.writeFileSync(userFile, JSON.stringify([]));
}
app.post("/api/signup", async (req, res) => {
  console.log("Request received:", req.body);
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Fill all the required fields" });
  }

  try {
    const data = fs.readFileSync(userFile, "utf-8");
    let users = JSON.parse(data);
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now(),
      name,
      email,
      password: hashedPassword
    };
    users.push(newUser);
    fs.writeFileSync(userFile, JSON.stringify(users, null, 2));
    res.status(201).json({
      success: true,
      message: "Signup Successful"
    });

  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const data = fs.readFileSync(userFile, "utf-8");
    let users = JSON.parse(data);
    const user = users.find(user => user.email === email);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.json({
      success: true,
      message: "Login Successful"
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});