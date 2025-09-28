const express = require("express");
const cors = require("cors");
const fs = require("fs");


const app = express();
const PORT = 5000;
const DATA_FILE = "registrations.json";

app.use(cors());
app.use(express.json());

// Ensure file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, "[]");
}

app.post("/register", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: "All fields required" });

  const registrations = JSON.parse(fs.readFileSync(DATA_FILE));
  registrations.push({ name, email });
  fs.writeFileSync(DATA_FILE, JSON.stringify(registrations, null, 2));
  console.log("New Registration:", { name, email });

  res.json({ success: true });
});

app.get("/registrations", (req, res) => {
  const registrations = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(registrations);
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
