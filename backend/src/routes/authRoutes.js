const express = require("express");
const router = express.Router();
const { auth } = require("../config/firebase");

// SIGNUP (Backend level user creation)
router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await auth.createUser({
      email,
      password,
    });

    return res.status(201).json({ message: "User created", user });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// LOGIN (You MUST log in from frontend using Firebase client)
router.post("/login", (req, res) => {
  res.json({ message: "Use Firebase client SDK to login" });
});

module.exports = router;
// TEMPORARY ROUTE TO GENERATE TOKEN FOR TEST USER
router.get("/customToken/:uid", async (req, res) => {
  try {
    const { uid } = req.params;
    const token = await auth.createCustomToken(uid);
    return res.json({ token });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});
