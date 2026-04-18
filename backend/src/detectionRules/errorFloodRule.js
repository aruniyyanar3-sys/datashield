module.exports = function errorFloodRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes("500") ||
    message.includes("503")
  ) {
    return {
      threat: "Server Error Flood",
      severity: "MEDIUM"
    }
  }

  return null
}