const express = require("express");
const router = express.Router();
const Course = require("../models/course");

function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  req.flash("error", "you must be logged in");
  res.redirect("/login");
}

router.get("/courses", async (req, res) => {
  const courses = await Course.find({});
  res.render("courses/index", { courses });
});

router.get("/course/new", isLoggedIn, (req, res) => {
  res.render("courses/new");
});

router.post("/courses", isLoggedIn, async (req, res) => {
  const course = new Course(req.body.course);
  await course.save();
  req.flash("success", "new course created");
  res.redirect("/courses");
});

router.get("/courses/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.render("courses/show", { course });
});

router.get("/courses/:id/edit", isLoggedIn, async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.render("courses/edit", { course });
});

router.put("/courses/:id", isLoggedIn, async (req, res) => {
  const { price, image, duration, courseStartDate } = req.body.course;
  await Course.findByIdAndUpdate(req.params.id, { price, image, duration, courseStartDate });
  req.flash("success", "course updated");
  res.redirect("/courses/" + req.params.id);
});

router.delete("/courses/:id/delete", isLoggedIn, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  req.flash("success", "course deleted");
  res.redirect("/courses");
});

module.exports = router;
