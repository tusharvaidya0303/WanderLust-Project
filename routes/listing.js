const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const { listingSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner } = require("../middleware.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage }); 

const listingController = require("../controllers/listing.js");

// Validate form data
const validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, msg);
    } else {
        next();
    }
};

// Routes
router.get("/", wrapAsync(listingController.index));
router.get("/new", isLoggedIn, listingController.renderNewForm);

// CREATE
router.post(
    "/", 
    isLoggedIn, 
    upload.single('listing[image]'),  // match form input name
    validateListing, 
    wrapAsync(listingController.createListing)
);

// SHOW
router.get("/:id", wrapAsync(listingController.showListings));

// EDIT
router.get("/:id/edit", isOwner, wrapAsync(listingController.renderEditForm));

// UPDATE
router.put(
    "/:id", 
    isLoggedIn, 
    isOwner, 
    upload.single('listing[image]'), // match form input name
    wrapAsync(listingController.updateListing)
);

// DELETE
router.delete("/:id", isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

module.exports = router;
