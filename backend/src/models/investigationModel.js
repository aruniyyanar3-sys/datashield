const pool = require("../config/db")

exports.addInvestigation = async (alert_id, notes) => {

 return pool.query(
  "INSERT INTO investigations(alert_id,notes) VALUES($1,$2)",
  [alert_id, notes]
 )

}