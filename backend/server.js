const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

const filePath = path.join(__dirname, "database", "messages.json");

// Ensure DB exists
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify({ messages: [] }, null, 2));
}

// Read
const readData = () => JSON.parse(fs.readFileSync(filePath));

// Write
const writeData = (data) =>
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

// ---------------- APIs ----------------

// GET messages
app.get("/api/messages", (req, res) => {
  const data = readData();
  res.json({ success: true, data: data.messages });
});

// POST message
app.post("/api/messages", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }

  const data = readData();

  const newMsg = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toLocaleString()
  };

  data.messages.push(newMsg);
  writeData(data);

  res.json({ success: true, message: "Message Sent Successfully 🎉" });
});

// Services
app.get("/api/services", (req, res) => {
  res.json({
    success: true,
    data: [
      { title: "Bus Pass", desc: "Apply for transport pass" },
      { title: "Scholarship", desc: "Financial support services" },
      { title: "Certificates", desc: "Request official documents" }
    ]
  });
});

// About
app.get("/api/about", (req, res) => {
  res.json({
    success: true,
    data: {
      text: "A modern portal for students to access services seamlessly."
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});