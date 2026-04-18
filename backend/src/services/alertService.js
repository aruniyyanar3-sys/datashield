const db = require("../config/db")

async function saveAlerts(alerts) {

  for (const alert of alerts) {

    const checkQuery = `
      SELECT id FROM alerts
      WHERE threat_type = $1
      AND description = $2
      AND timestamp > NOW() - INTERVAL '60 seconds'
    `

    const check = await db.query(checkQuery, [
      alert.threat_type,
      alert.log_message
    ])

    if (check.rows.length > 0) {
      console.log("⚠️ Duplicate alert skipped")
      continue
    }

    const insertQuery = `
      INSERT INTO alerts
      (threat_type, severity, host, process, description, timestamp)
      VALUES ($1,$2,$3,$4,$5,NOW())
    `

    await db.query(insertQuery, [
      alert.threat_type,
      alert.severity,
      "web-server",
      "apache",
      alert.log_message   // THIS FILLS DESCRIPTION
    ])

  }

}

module.exports = { saveAlerts }