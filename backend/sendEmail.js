const nodemailer = require("nodemailer");

const sendEmail = async (email, subject, message) => {
    const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    // service: "gmail",
    auth: {
        user: process.env.MY_EMAIL,
        pass: process.env.MY_PASSWORD
    }
})

await transporter.sendMail({
    from: process.env.MY_EMAIL,
    to:email,
    text: message,
    subject: subject
})
}

module.exports=sendEmail;