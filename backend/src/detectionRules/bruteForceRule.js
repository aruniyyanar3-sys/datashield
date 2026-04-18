module.exports = function bruteForceRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes("/login") &&
    message.includes("401")
  ) {
    return {
      threat: "Brute Force Login Attempt",
      severity: "HIGH"
    }
  }

  return null
}