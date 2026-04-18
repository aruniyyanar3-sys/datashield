const alertModel = require("../models/alertModel")

exports.getAlerts = async (req, res) => {

 const alerts = await alertModel.getAlerts()

 res.json(alerts)

}

exports.createAlert = async (req, res) => {

 await alertModel.createAlert(req.body)

 res.json({ message: "Alert stored" })

}