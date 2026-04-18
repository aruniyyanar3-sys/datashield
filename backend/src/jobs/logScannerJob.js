const fetchLogs = require("../services/opensearchService")
const detectThreats = require("../services/threatDetectionService")
const alertService = require("../services/alertService")

async function scanLogs() {

  console.log("🔍 Scanning logs...")

  const logs = await fetchLogs()

  if (!logs || logs.length === 0) {
    console.log("⚠️ No logs found")
    return
  }

  const alerts = detectThreats(logs)

  if (!alerts || alerts.length === 0) {
    console.log("✅ No threats detected")
    return
  }

  console.log(`⚠️ ${alerts.length} threats detected`)

  await alertService.saveAlerts(alerts)

}

module.exports = scanLogs