const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRediretUrl } = require("../middleware.js");

const userController = require("../controllers/users.js")

router.get("/signup", userController.renderSignup)

router.post("/signup", wrapAsync (userController.signup));

router.get("/login", userController.renderLoginform);

router.post("/login", saveRediretUrl, passport.authenticate('local',  {failureRedirect : '/login', failureFlash:true}) , userController.login);

router.get("/logout", userController.logout)


module.exports = router;