module.exports = function suspiciousUserAgentRule(log){

  const message = log._source?.log || ""

  if(
    message.includes("sqlmap") ||
    message.includes("nikto") ||
    message.includes("nmap") ||
    message.includes("curl")
  ){
    return {
      threat: "Suspicious Scanner Detected",
      severity: "HIGH"
    }
  }

  return null
}