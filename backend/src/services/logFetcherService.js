const fetchLogs = require("../services/opensearchService")
const detectThreats = require("../services/threatDetectionService")
const alertService = require("../services/alertService")

async function scanLogs() {

  console.log("🔍 Scanning logs...")

  const logs = await fetchLogs()

  const alerts = detectThreats(logs)

  if (alerts.length > 0) {

    console.log(`⚠️ ${alerts.length} threats detected`)

    await alertService.saveAlerts(alerts)

  } else {

    console.log("✅ No threats detected")

  }

}

module.exports = scanLogs