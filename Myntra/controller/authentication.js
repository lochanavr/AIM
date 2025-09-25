const auth = require("../models/authentication");
const express = require("express");
const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { config } = require("dotenv");
const { validate } = require("../models/authentication");
const salt = 10;
const dotenv = require("dotenv");
require("dotenv").config();
const privacyKey = process.env.JWT_SECRET;
const { verifyToken } = require("../middleware/authentication");
const { use } = require("react");



const register = async (req, res) => {
    try {
        console.log("running34............")
        const { name, email, password, phone } = req.body;
        console.log("name......", name)
        const userExist = await auth.findOne({ $or: [{ email: email }, { phone: phone }] });
        console.log("userExist..........", userExist);

        if (userExist) {
            console.log("---userexist1", userExist);
            return res.json({ message: "email or Phone is already", });
        }
        console.log("running2............")

        const hashedPassword = await bcryptjs.hash(password, salt);
        console.log("------hashed password----------", hashedPassword);
        req.body.password = hashedPassword;
        console.log("req.body.......", req.body)
        const createUser = await auth.create(req.body);
        if (!createUser) {
            return res.json({ message: "user create failed" })
        }

        return res.json({
            message: "User created successfully",
            result: createUser
        });
    } catch (error) {
        console.log("Error 12");
    }
};


const signin = async (req, res) => {
    try {
        const { email, phone } = req.body;

        const userExists = await auth.findOne({ email });

        if (!userExists) {
            return res.json({ message: "user not registered, please register" });
        }

        console.log("-----------user exists-------------", userExists);
    } catch (error) {
        console.log("");
        return res.status.json({})
    }
};


module.exports = {
    register
}


