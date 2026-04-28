const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  if(!email||!password) {
    return res.status(400).json({ message: "Fill all the required fields" });
  }

  try {
    const userFolder = path.join(__dirname, "public/uploads");

    if (!fs.existsSync(userFolder)) {
      return res.status(404).json({ message: "No users found" });
    }

    const files = fs.readdirSync(userFolder);
    const foundUser = files.find(file => {
      if (file.endsWith(".json")) {
        const filePath = path.join(userFolder, file);
        const userData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        return userData.email === email;
      }
      return false;
    });

    if (!foundUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const userData = JSON.parse(fs.readFileSync(path.join(userFolder, foundUser), "utf-8"));
    const isMatch = await bcrypt.compare(password, userData.password);
    if (isMatch) {
      return res.status(200).json({
        success: true,
        message: "Login successful",
        userId: userData.id,
        name: userData.name
      });
    } else {
      return res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
