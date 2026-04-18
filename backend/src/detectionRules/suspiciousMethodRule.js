module.exports = function suspiciousMethodRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes("DELETE") ||
    message.includes("PATCH") ||
    message.includes("PUT")
  ) {
    return {
      threat: "Suspicious HTTP Method",
      severity: "MEDIUM"
    }
  }

  return null
}