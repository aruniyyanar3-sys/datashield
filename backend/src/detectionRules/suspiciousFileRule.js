module.exports = function suspiciousFileRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes(".sql") ||
    message.includes(".backup") ||
    message.includes(".dump")
  ) {
    return {
      threat: "Sensitive File Access Attempt",
      severity: "HIGH"
    }
  }

  return null
}