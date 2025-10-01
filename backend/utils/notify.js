// const nodemailer = require('nodemailer');
// const twilio = require('twilio');

// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS
//   }
// });

// const twilioClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);
// const fromWhats = process.env.TWILIO_WHATSAPP_FROM;

// async function sendEmail(to, subject, text) {
//   return transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
// }

// async function sendWhatsApp(toPhone, body) {
//   // toPhone should be E.164 with country code, e.g. +91...
//   return twilioClient.messages.create({
//     from: fromWhats,
//     to: `whatsapp:${toPhone}`,
//     body
//   });
// }

// module.exports = { sendEmail, sendWhatsApp };
// the above code contains the function with the twillo integration to send whatsapp messages.



// the below code is solely for sending email without using twillo
const nodemailer = require('nodemailer');

// Create a transporter for sending emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // your Gmail
    pass: process.env.EMAIL_PASS  // app password
  }
});

/**
 * Send an email
 * @param {string} to - recipient email
 * @param {string} subject - email subject
 * @param {string} text - email body
 */
async function sendEmail(to, subject, text) {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text
  });
}

module.exports = { sendEmail };
