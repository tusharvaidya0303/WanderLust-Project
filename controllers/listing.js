const Listing = require("../models/listing.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/expressError.js");

// INDEX
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

// NEW FORM
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// SHOW
module.exports.showListings = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");
    res.render("listings/show.ejs", { listing });
};

// CREATE
// CREATE
module.exports.createListing = async (req, res) => {
    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner= req.user._id;
    newListing.image = {url,filename};
    await newListing.save();
    req.flash("success","New Listing Created");
    res.redirect("/listings");
};


// RENDER EDIT FORM
module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested does not exists!");
        res.redirect("/listings");
    }
    let orignalImageUrl = listing.image.url;
    orignalImageUrl = orignalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs", { listing, orignalImageUrl });
};

// UPDATE
module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) throw new ExpressError(404, "Listing not found");

    // Update text fields
    if (req.body.listing) {
        const listingData = { ...req.body.listing };
        delete listingData.image; // prevent overwriting image with plain string
        listing.set(listingData);
    }

    // Replace image if new file uploaded (Cloudinary)
    if (req.file) {
        listing.image = {
            url: req.file.path,       // ✅ Cloudinary URL
            filename: req.file.filename, // ✅ Cloudinary public_id
        };
    }

    await listing.save();
    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${listing._id}`);
};


// DELETE
module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted");
    res.redirect("/listings");
};
