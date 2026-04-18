exports.classifySeverity = (priority) => {

 if (priority === "Critical") return "high"
 if (priority === "Warning") return "medium"

 return "low"

}