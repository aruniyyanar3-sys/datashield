const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const userModel = require("../models/userModel")

exports.register = async (req, res, next) => {

 const { username, email, phone, password, confirmPassword } = req.body

 try {

  const phoneRegex = /^[0-9]{10}$/

  if (!phoneRegex.test(phone))
   return res.status(400).json({ message: "Phone must be 10 digits" })

  if (password !== confirmPassword)
   return res.status(400).json({ message: "Passwords do not match" })

  const hash = await bcrypt.hash(password, 10)

  await userModel.createUser(username, email, phone, hash)

  res.json({ message: "User registered successfully" })

 } catch (err) {
  next(err)
 }

}

exports.login = async (req, res, next) => {

 const { email, password } = req.body

 try {

  const user = await userModel.findUserByEmail(email)

  if (user.rows.length === 0)
   return res.status(404).json({ message: "User not found" })

  const valid = await bcrypt.compare(password, user.rows[0].password_hash)

  if (!valid)
   return res.status(401).json({ message: "Invalid password" })

  const token = jwt.sign(
   { id: user.rows[0].id },
   process.env.JWT_SECRET,
   { expiresIn: "1d" }
  )

  res.json({ token })

 } catch (err) {
  next(err)
 }

}