const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");

router.get("/register", (req, res) => {
  res.render("auth/register");
});

router.post("/register", async (req, res) => {
  try {
    const { username, password, gender, number } = req.body;
    const newUser = new User({ username, gender, number });
    const registered = await User.register(newUser, password);
    req.login(registered, (err) => {
      if (err) return next(err);
      req.flash("success", "welcome " + registered.username);
      res.redirect("/courses");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/register");
  }
});

router.get("/login", (req, res) => {
  res.render("auth/login");
});

router.post("/login", passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: true
}), (req, res) => {
  req.flash("success", "welcome back " + req.user.username);
  res.redirect("/courses");
});

router.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "logged out successfully");
    res.redirect("/login");
  });
});

module.exports = router;
