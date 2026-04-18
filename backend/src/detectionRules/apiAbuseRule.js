module.exports = function apiAbuseRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes("/api") &&
    message.includes("429")
  ) {
    return {
      threat: "API Abuse / Rate Limit Attack",
      severity: "MEDIUM"
    }
  }

  return null
}