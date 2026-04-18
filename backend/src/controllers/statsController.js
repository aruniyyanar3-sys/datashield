const pool = require("../config/db")

exports.getSeverityStats = async (req, res) => {

 const result = await pool.query(
  "SELECT severity, COUNT(*) FROM alerts GROUP BY severity"
 )

 res.json(result.rows)

}