const investigationModel = require("../models/investigationModel")

exports.addInvestigation = async (req, res) => {

 const { alert_id, notes } = req.body

 await investigationModel.addInvestigation(alert_id, notes)

 res.json({ message: "Investigation saved" })

}