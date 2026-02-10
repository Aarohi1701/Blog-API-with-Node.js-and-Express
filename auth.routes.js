const express = require("express");
const router = express.Router();
const users = [];

router.post("/register", (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) return res.status(400).json({ success: false });
  const id = Date.now();
  const user = { id, username, email, password };
  users.push(user);
  console.log("Users array:", users); // debug
  res.status(201).json({ success: true, data: { id, username, email } });
});

router.get("/user/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  const { password, ...userData } = user;
  res.json(userData);
});

module.exports = router;
