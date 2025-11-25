// task3-login.js
const express = require("express");
const app = express();
app.use(express.json());

const fixedUser = {
  username: "admin",
  password: "1234"
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username === fixedUser.username &&
    password === fixedUser.password
  ) {
    return res.json({ success: true, message: "Login successful!" });
  }

  res.json({ success: false, message: "Invalid credentials" });
});

app.listen(3002, () => console.log("Task 3 running on port 3002"));
