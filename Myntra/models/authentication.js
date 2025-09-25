
const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
    {
        email: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        phone: { type: Number, required: true, unique: true },
        password: { type: String, required: true, unique: true },
        isDeleted: { type: Boolean, default: false },
    }, {
    timestamps: true
});

const auth = mongoose.model("auth", authSchema);
module.exports = auth;
