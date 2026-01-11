const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());

// test API
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // temporary check
  if (email === "test@gmail.com" && password === "1234") {
    res.json({ success: true, message: "Login successful" });
  } else {
    res.json({ success: false, message: "Invalid credentials" });
  }
});

// upload pdf API
app.post("/upload-pdf", (req, res) => {
  res.json({ message: "PDF received (logic later)" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
