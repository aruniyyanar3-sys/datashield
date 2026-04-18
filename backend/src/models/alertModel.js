const db = require("../config/db")

async function createAlert(alert) {

  const query = `
    INSERT INTO alerts 
    (threat_type, severity, host, process, description, timestamp)
    VALUES ($1,$2,$3,$4,$5,$6)
  `

  await db.query(query, [
    alert.threat_type,
    alert.severity,
    alert.host,
    alert.process,
    alert.description,
    alert.timestamp
  ])

}

async function getAlerts() {

  const result = await db.query(
    "SELECT * FROM alerts ORDER BY timestamp DESC"
  )

  return result.rows
}

module.exports = {
  createAlert,
  getAlerts
}