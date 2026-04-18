module.exports = function sensitivePathRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes("/admin") ||
    message.includes("/config") ||
    message.includes(".env")
  ) {
    return {
      threat: "Sensitive Path Access",
      severity: "HIGH"
    }
  }

  return null
}