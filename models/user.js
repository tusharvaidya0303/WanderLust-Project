const { string, required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportlocalmongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
}) // USERNAME and PASSWORD automatically created by password local mongoose

userSchema.plugin(passportlocalmongoose);

module.exports = mongoose.model('User', userSchema);