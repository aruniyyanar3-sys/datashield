module.exports = function directoryTraversalRule(log) {

  const message = log._source?.log || ""

  if (
    message.includes("../") ||
    message.includes("..\\") ||
    message.includes("/etc/passwd")
  ) {
    return {
      threat: "Directory Traversal Attack",
      severity: "HIGH"
    }
  }

  return null
}