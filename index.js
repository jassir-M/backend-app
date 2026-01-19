const express = require("express");
const app = express();

// Use Render's port or fallback to 5000 for local dev
const PORT = process.env.PORT || 5000;

// Root route
app.get("/", (req, res) => {
  res.send("node + Docker is successfully running");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
