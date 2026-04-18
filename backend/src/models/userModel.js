const pool = require("../config/db")

exports.createUser = async (username, email, phone, password_hash) => {

 return pool.query(
  "INSERT INTO users(username,email,phone,password_hash) VALUES($1,$2,$3,$4)",
  [username, email, phone, password_hash]
 )

}

exports.findUserByEmail = async (email) => {

 return pool.query(
  "SELECT * FROM users WHERE email=$1",
  [email]
 )

}