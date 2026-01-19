const express = require("express");
const app = express();
const PORT = 5000;

// Root route
app.get("/", (req, res) => {
  res.send("node + Docker is successfully running");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
