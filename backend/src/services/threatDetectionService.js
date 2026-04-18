const sqlInjectionRule = require("../detectionRules/sqlInjectionRule")
const directoryTraversalRule = require("../detectionRules/directoryTraversalRule")
const suspiciousMethodRule = require("../detectionRules/suspiciousMethodRule")
const sensitivePathRule = require("../detectionRules/sensitivePathRule")
const bruteForceRule = require("../detectionRules/bruteForceRule")
const apiAbuseRule = require("../detectionRules/apiAbuseRule")
const errorFloodRule = require("../detectionRules/errorFloodRule")
const suspiciousFileRule = require("../detectionRules/suspiciousFileRule")

const adminScanRule = require("../detectionRules/adminScanRule")
const suspiciousUserAgentRule = require("../detectionRules/suspiciousUserAgentRule")

function detectThreats(logs) {

  const alerts = []

  const rules = [
    sqlInjectionRule,
    directoryTraversalRule,
    suspiciousMethodRule,
    sensitivePathRule,
    bruteForceRule,
    apiAbuseRule,
    errorFloodRule,
    suspiciousFileRule,
    adminScanRule,
    suspiciousUserAgentRule
  ]

  logs.forEach(log => {

    const message = log._source?.log || ""

    rules.forEach(rule => {

      const result = rule(log)

      if (result) {

        alerts.push({
          threat_type: result.threat,
          severity: result.severity,
          host: log._source?.host || "web-server",
          process: "apache",
          description: message,
          timestamp: log._source?.["@timestamp"] || new Date()
        })

      }

    })

  })

  return alerts

}

module.exports = detectThreats