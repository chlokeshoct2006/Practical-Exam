const express = require("express");
const session = require("express-session");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Session setup
app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // true only in HTTPS
  })
);

// Dummy user
const USER = {
  username: "admin",
  password: "1234"
};

// Auth middleware
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    return next();
  }
  return res.status(401).send("Unauthorized");
}

// Routes

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    // Create session
    req.session.user = { username };

    return res.send("Login Successful");
  }

  res.status(401).send("Invalid Credentials");
});

// DASHBOARD (Protected)
app.get("/dashboard", isAuthenticated, (req, res) => {
  res.send(`Welcome ${req.session.user.username} to dashboard`);
});

// LOGOUT
app.get("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send("Error logging out");
    res.send("Logged out successfully");
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});