require("dotenv").config();
const express = require('express');
const app = express();
const port = 8080;
const path = require("path");
const sendEmail = require('./sendEmail');
const cors = require('cors');

const verifyOtp = [];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
    res.render('email.ejs');
});

app.post("/sendEmail", async (req, res) => {
    const email = req.body.email;
    const otp = Math.floor(100000 + Math.random() * (900000));
    verifyOtp.push(otp);
    const subject = "Email Verification";
    const message = `your otp for email verification is ${otp}`;
    await sendEmail(email, subject, message);
    console.log(`email sent to a user otp is ${otp}`);
    res.json({ success: true, message: "email sent", otp })
});

app.post("/verifyotp", (req, res) => {
    const otp = req.body.otp;
    if (!otp) {
        return res.send("Please Enter Your Verfication code");
    } if (otp != verifyOtp[verifyOtp.length - 1]) {
        return res.send("Invalid OTP!")
    } res.json({ success: true, message: "OTP Is Verified!" });

});

app.listen(port, () => {
    console.log("server started");
});