const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  number: {
    type: Number,
    required: true
  },
  coursesEnrolled: [
    {
      courseName: {
        type: String
      }
    }
  ]
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);
