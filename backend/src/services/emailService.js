const transporter = require("../config/emailConfig")

exports.sendAlertEmail = async (subject, message) => {

 await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: process.env.ALERT_EMAIL,
  subject,
  text: message
 })

}