const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Spendwise API Running...");
});

// Port
const PORT = 5000;

// Start server
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});