const express = require("express");
const app = express();

// middleware to read JSON body
app.use(express.json());

// ✅ CORRECT import (must match filename)
const authRoutes = require("./routes/auth.routes");

// ✅ mount router
app.use("/api", authRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
