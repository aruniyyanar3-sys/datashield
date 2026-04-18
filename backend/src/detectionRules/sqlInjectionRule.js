module.exports = function sqlInjectionRule(log){

  const message = log._source.log || ""

  if(
    message.includes("' OR '1'='1") ||
    message.includes("UNION SELECT") ||
    message.includes("--")
  ){
    return {
      threat: "SQL Injection Attempt",
      severity: "HIGH"
    }
  }

  return null
}