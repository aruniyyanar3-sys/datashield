module.exports = function adminScanRule(log){

  const message = log._source?.log || ""

  if(
    message.includes("/admin") ||
    message.includes("/dashboard") ||
    message.includes("/login")
  ){
    return {
      threat: "Admin Panel Scanning",
      severity: "MEDIUM"
    }
  }

  return null
}